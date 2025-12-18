import { createAsyncThunk } from "@reduxjs/toolkit";

import Base from "Request/BaseUrl";
import { apiRequest } from "Request/Request";
import { INotification } from "Store/Redux-Types";
import { RejectValue } from "./Types"


export const getNotification = createAsyncThunk<
INotification,// the data type  i am getting from the api
void,// the data type i am sending to the api
{ rejectValue: RejectValue }>("notification/all",
    async (_, thunkAPI) => {
        const Axios = await Base();
        return apiRequest(Axios.get('api/v1/notifications'),  thunkAPI);
    });