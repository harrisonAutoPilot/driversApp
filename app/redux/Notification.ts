import { createSlice} from "@reduxjs/toolkit";
import { getNotification} from "Request/Notification";
import { InitialStateNotification, INotification} from './Redux-Types';

const initialState: InitialStateNotification = {
    notification: <INotification>{ notifications: []},
    status: 'idle',
    errors: undefined, 
};

export const notificationSlice = createSlice({
    name: "notification",
    initialState,
    reducers:{
        cleanup: (state) => {
            state.status = "idle";
            state.errors =undefined;
            state.notification = <INotification>{ notifications: []};
        },
        
    },
    extraReducers: builder => {
        builder
            .addCase(getNotification.pending, state => {
                state.status = "pending";
                state.errors = undefined;
                state.notification = <INotification>{ notifications: []};
            })
            
            .addCase(getNotification.fulfilled, (state, action) => {
                 console.log(action.payload)
                state.notification = action.payload;
                state.status = "success";
            })
            .addCase(getNotification.rejected, (state, { payload }) => {
                state.status = "failed";
                state.errors = payload;
            })
           
    }
});

export const { cleanup } = notificationSlice.actions

export default notificationSlice.reducer;