import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    details: {},
    profileDetails: {},
    profile: '',
    loggedUserDetails: {},
    sessionStatus: false,
    registerFormDetails: {}
};

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setUserDetails: (state, action) => {
            state.details = action.payload
        },
        setProfileDetails: (state, action) => {
            state.profileDetails = action.payload
        },
        setLoggedUserDetails: (state, action) => {
            state.loggedUserDetails = action.payload
        },
        setUserProfile: (state, action) => {
            state.profile = action.payload;
        },
        setSessionStatus: (state, action) => {
            state.sessionStatus = action.payload;
        },
        setRegisterFormDetails: (state, action) => {
            state.registerFormDetails = action.payload
        },
    },
});

export const {
    setUserDetails,
    setUserProfile,
    setSessionStatus,
    setProfileDetails,
    setLoggedUserDetails,
    setRegisterFormDetails
} = userSlice.actions;

export default userSlice.reducer;
