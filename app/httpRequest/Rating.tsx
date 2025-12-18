import { createAsyncThunk } from "@reduxjs/toolkit";

import Base from "Request/BaseUrl";
import { apiRequest } from "Request/Request";
import { IRating } from "Store/Redux-Types";
import { RejectValue } from "./Types"


export const getRating = createAsyncThunk<
IRating, 
number,
{ rejectValue: RejectValue }>("request/id",
    async (id, thunkAPI) => {
        const Axios = await Base();
        return apiRequest(Axios.get(`api/v1/drivers/${id}/ratings`),  thunkAPI);
    });
    