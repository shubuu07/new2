import axios from 'axios';
import { atob } from 'react-native-quick-base64';
import config from '../env';
import { setToken } from '../../redux/slice/authSlice';
import { resetAndNavigate } from './RootNavigation';
import { setUserDetails } from '../../redux/slice/userSlice';
import Storage from '../../redux/storage';
import { Alert } from 'react-native';

let store;
export const injectStore = (_store) => {
    store = _store;
};

const customAxios = axios.create({
    baseURL: config.API_URL,
});

customAxios.interceptors.request.use(
    async (config) => {
        const token = await Storage.getItem('@storage_Key');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Global flag to show maintenance alert only once
let maintenanceAlertShown = false;

// Unified response interceptor
customAxios.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;
        const { response, message } = error;

        // ✅ Handle maintenance mode (show alert only once)
        if (!response || response.status >= 500) {
            if (!maintenanceAlertShown) {
                maintenanceAlertShown = true;
                Alert.alert('Maintenance', 'Our servers are currently under maintenance. Please try again later.', [
                    { text: 'OK', onPress: () => (maintenanceAlertShown = false) },
                ]);
            }
            return Promise.reject(error);
        }

        // ✅ Handle network errors (offline screen navigation)
        if (message === 'Network Error') {
            console.log('Network error detected. Navigating to offline screen...');
            resetAndNavigate('offline');
            return Promise.reject(error);
        }

        // ✅ Handle token expiration (refresh logic)
        if (response.status === 401 || response.status === 403) {
            const refreshToken = await Storage.getItem('@storage_refresh');
            if (refreshToken && !isTokenExpired(refreshToken)) {
                try {
                    const newAccessToken = await refreshAccessToken(refreshToken);
                    originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
                    return customAxios(originalRequest); // Retry original request
                } catch (err) {
                    console.error('Error refreshing token:', err);
                    await handleLogout();
                }
            } else {
                console.log('Refresh token expired. Redirecting to login...');
                await handleLogout();
            }
        }

        return Promise.reject(error);
    }
);

// Logout and clear user data
const handleLogout = async () => {
    store.dispatch(setUserDetails({}));
    await Storage.multiRemove(['@storage_Key', '@storage_refresh']);
    store.dispatch(
        setToken({
            refreshToken: undefined,
            accessToken: undefined,
            isLogged: false,
        })
    );
    resetAndNavigate('login');
};

// Refresh access token using the refresh token
const refreshAccessToken = async (refreshToken) => {
    try {
        const response = await axios.post(`${config?.API_URL}/api/token/refresh/`, {
            refresh: refreshToken,
        });
        const newAccessToken = response?.data?.access;
        await Storage.setItem('@storage_Key', newAccessToken);
        return newAccessToken;
    } catch (error) {
        console.error('Failed to refresh access token:', error);
        throw error;
    }
};

// Helper to check if JWT token is expired
const isTokenExpired = (token) => {
    try {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const decodedToken = JSON.parse(atob(base64));
        return decodedToken.exp < Math.floor(Date.now() / 1000); // Check expiration
    } catch (error) {
        console.error('Error decoding token:', error);
        return true; // Treat as expired if decoding fails
    }
};

export default customAxios;
