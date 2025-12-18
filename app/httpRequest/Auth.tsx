import { createAsyncThunk } from "@reduxjs/toolkit";
import Base from "Request/BaseUrl";
import { apiRequest } from "Request/Request";
import { InferType } from "yup";


import { loginSchema, forgotPinSchema } from "Helper/Schema";
import { RejectValue, forgotPinProp,uploadImgProp, UpdatePasswordProp, MessageProp, PropId,AsyncThunkConfig, } from "./Types";
import { IUser } from "Store/Redux-Types";

type Login = InferType<typeof loginSchema>

type ForgotPin = InferType<typeof forgotPinSchema>

type UpdatePassword = UpdatePasswordProp & PropId


export const login = createAsyncThunk<
    void,
    Login,
    { rejectValue: RejectValue }>("auth/login",
        async (user, thunkAPI) => {
            const Axios = await Base();
            return apiRequest(Axios.post('api/v1/driver/login', user), thunkAPI, "auth")
        });


export const forgotPin = createAsyncThunk<
    forgotPinProp,
    ForgotPin,
    { rejectValue: RejectValue }>
    ("auth/forgot_pin",
        async (user, thunkAPI) => {
            const Axios = await Base();
            return apiRequest(Axios.post('api/v1/users/pin/reset', user),
                thunkAPI)
        });
        

export const getUser = createAsyncThunk<
    IUser,
    void,
    { rejectValue: RejectValue }>("auth/user",
        async (_, thunkAPI) => {
            const Axios = await Base();
            return apiRequest(Axios.get('api/v1/user'), thunkAPI);
        });


export const updateUserImage = createAsyncThunk<
    MessageProp, //@: return response type
    uploadImgProp, //@: payload type
    { rejectValue: RejectValue }> //@: response error type
    ("auth/image/update",
        async (user, thunkAPI) => {
            const Axios = await Base();
            return apiRequest(Axios.post(`api/v1/users/upload-image/${user.id}`, user),
                thunkAPI)
        });


export const updateUserPassword = createAsyncThunk<
    MessageProp, //@: return response type
    UpdatePassword, //@: payload type
    { rejectValue: RejectValue }> //@: response error type
    ("auth/password/update",
        async (user, thunkAPI) => {
            const Axios = await Base();
            return apiRequest(Axios.patch(`api/v1/users/password/${user.id}`, user),
                thunkAPI)
        });

    export const fcmToken = createAsyncThunk<void, string, AsyncThunkConfig>("auth/firebase",
        async (token, thunkAPI) => {
            const formData = new FormData();
            formData.append('firebase_device_key', token);
            const Axios = await Base();
            return apiRequest(Axios.post(`api/v1/firebase/store-token`, formData, {
                headers: {
                'Content-Type': 'multipart/form-data'
                }}),
                thunkAPI)
        });
        
