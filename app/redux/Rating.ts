import { createSlice} from "@reduxjs/toolkit";
import { getRating} from "Request/Rating";
import { InitialStateRating, IRating} from './Redux-Types';

const initialState: InitialStateRating = {
    rating: <IRating>{},
    status: 'idle',
    errors: undefined, 
};

export const ratingSlice = createSlice({
    name: "rating",
    initialState,
    reducers:{
        cleanup: (state) => {
            state.status = "idle";
            state.errors = undefined;
            state.rating = <IRating>{};
        },
        
    },
    extraReducers: builder => {
        builder
            .addCase(getRating.pending, state => {
                state.status = "pending";
                state.errors = undefined;
                state.rating = <IRating>{};
            })
            .addCase(getRating.fulfilled, (state, action) => {
                state.rating = action.payload;
                state.status = "success";
            })
            .addCase(getRating.rejected, (state, { payload }) => {
                state.status = "failed";
                state.errors = payload;
            })
           
    }
});

export const { cleanup } = ratingSlice.actions

export default ratingSlice.reducer;