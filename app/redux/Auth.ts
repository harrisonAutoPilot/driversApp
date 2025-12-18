import { createSlice } from "@reduxjs/toolkit";
import { login, getUser, updateUserImage,updateUserPassword, forgotPin,fcmToken } from "Request/Auth";
import { InitialStateAuth, IUser, AuthError } from './Redux-Types';
import {MessageProp, Status} from "Request/Types"


const initialState: InitialStateAuth = {
    isAuthenticated: false,
    user: <IUser>{},
    status: "idle",
    update:"idle",
    errors: undefined,
    fcmTokenStatus: Status.idle,
    updateMsg: <MessageProp>{}
}

export const authSlice = createSlice({
    name: "auth",
    initialState,

    reducers: {
        cleanup: (state) => {
            state.errors = {} as AuthError
            state.status = "idle"
            state.update = "idle"
            state.updateMsg = <MessageProp>{} 

        },
        logout(state) {
            console.log('🚪 Logout - clearing auth state');
            state.status = "idle";
            state.isAuthenticated = false;
            state.user = <IUser>{};
            state.errors = undefined;
        }
    },

    extraReducers: builder => {
        builder
            .addCase(login.pending, (state) => {
                state.status = "pending";
                state.errors = undefined;
                // Don't set isAuthenticated to false on pending
                // Keep existing auth state until login completes
            })
            .addCase(login.fulfilled, (state) => {
                console.log('✅ Login fulfilled - setting isAuthenticated to true');
                state.isAuthenticated = true;
                state.status = "success";
                state.errors = undefined;
                // Clear any previous errors on successful login
            })
            .addCase(login.rejected, (state, action) => {
                state.status = "failed";
                state.errors = action.payload; 
            })

            builder
            .addCase(getUser.pending, state => {
                state.status = "pending";
                state.errors = undefined;
                state.user = <IUser>{};
            })
            .addCase(getUser.fulfilled, (state, { payload }) => {
                console.log('✅ GetUser fulfilled - user data loaded');
                state.status = "success";
                state.user = payload;
                // Ensure isAuthenticated is still true after getting user data
                state.isAuthenticated = true;
            })
            .addCase(getUser.rejected, (state, { payload }) => {
                state.status = "failed";
                state.errors = payload;
                // Don't set isAuthenticated to false here - login succeeded,
                // getUser failure shouldn't log the user out
                // Only logout action should set isAuthenticated to false
            })

            builder
            .addCase(forgotPin.pending, (state) => {
                state.status = "pending";
                state.errors = undefined;
            })
            .addCase(forgotPin.fulfilled, (state) => {
                state.status = "success";
            })
            .addCase(forgotPin.rejected, (state, action) => {
                state.status = "failed";
                state.errors = action.payload;
            })

            builder
            .addCase(updateUserPassword.pending, (state) => {
                state.update = "pending";
                state.errors = undefined;
                state.updateMsg = <MessageProp>{}
            })
            .addCase(updateUserPassword.fulfilled, (state, { payload }) => {
                state.update = "success";
                state.updateMsg = payload;
            })
            .addCase(updateUserPassword.rejected, (state, { payload }) => {
                state.update = "failed";
                state.errors = payload;
            })


            builder
            .addCase(updateUserImage.pending, state => {
                state.update = "pending";
                state.errors = undefined;
                state.updateMsg = <MessageProp>{}
            })
            .addCase(updateUserImage.fulfilled, (state, {payload}) => {
                state.update = "success";
                state.updateMsg = payload;
            })
            .addCase(updateUserImage.rejected, (state, { payload }) => {
                state.update = "failed";
                state.errors = payload;
            })
            

            .addCase(fcmToken.pending, state => {
                state.fcmTokenStatus = Status.pending;
            })
            .addCase(fcmToken.fulfilled, (state) => {
                state.fcmTokenStatus = Status.success;
            })
            .addCase(fcmToken.rejected, (state) => {
                state.fcmTokenStatus = Status.failed;
            })

    }
});

export const { logout, cleanup } = authSlice.actions

export default authSlice.reducer;