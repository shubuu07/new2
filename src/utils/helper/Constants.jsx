import { Platform } from "react-native";
import Storage from "../../redux/storage";
import { setUserDetails } from "../../redux/slice/userSlice";
import { setToken } from "../../redux/slice/authSlice";

export const logoutUser = async (dispatch, navigation) => {
    dispatch(setUserDetails({}));
    Storage.multiRemove(['@storage_Key', '@storage_refresh']);
    const authSlicePayload = {
        refreshToken: undefined,
        accessToken: undefined,
        isLogged: false,
    };
    dispatch(setToken(authSlicePayload));
    navigation.toggleDrawer()
    if (Platform.OS === "android") {
        await navigation.replace('login');
    } else {
        navigation.navigate('login');
    }
}
