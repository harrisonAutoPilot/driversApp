import { createAsyncThunk } from "@reduxjs/toolkit";

import Base from "Request/BaseUrl";
import { apiRequest } from "Request/Request";
import { RejectValue, PropId, PropIdSearch, MessageProp, SearchProp } from "./Types";
import { Delivery, onGoingDeliveryType, ReturnDeliveryData, CountData } from "Store/Redux-Types";
import {Location, LocationUpdate} from "Screen/Home/Types"


export const getAllDeliveries = createAsyncThunk<
    Delivery,
    PropId,
    { rejectValue: RejectValue }>("delivery/all",
        async (no, thunkAPI) => {
            const Axios = await Base();
            return apiRequest(Axios.get(`api/v1/driver/orders?page=${no.id}`), thunkAPI);
        });

        

export const searchAllDeliveries = createAsyncThunk<
    Delivery,
    SearchProp,
    { rejectValue: RejectValue }>("delivery/search",
        async (search, thunkAPI) => {
            const Axios = await Base();
            return apiRequest(Axios.get(`api/v1/driver/orders?search=${search.searchText}&page=${search.pageNo}`), thunkAPI);
        });

export const getPendingDeliveries = createAsyncThunk<
    Delivery,
    PropId,
    { rejectValue: RejectValue }>("delivery/pending",
        async (no, thunkAPI) => {
            const Axios = await Base();
            return apiRequest(Axios.get(`api/v1/driver/orders/pending?page=${no.id}`), thunkAPI);
        });

export const searchPendingDeliveries = createAsyncThunk<
    Delivery,
    SearchProp,
    { rejectValue: RejectValue }>("delivery/searchPending",
        async (search, thunkAPI) => {
            const Axios = await Base();
            return apiRequest(Axios.get(`api/v1/driver/orders/pending?search=${search.searchText}&page=${search.pageNo}`), thunkAPI);
        });



export const getCompletedDeliveries = createAsyncThunk<
    Delivery,
    PropId,
    { rejectValue: RejectValue }>("delivery/completed",
        async (no, thunkAPI) => {
            const Axios = await Base();
            return apiRequest(Axios.get(`api/v1/driver/orders/delivered?page=${no.id}`), thunkAPI);
        });

export const searchCompletedDeliveries = createAsyncThunk<
    Delivery,
    SearchProp,
    { rejectValue: RejectValue }>("delivery/searchCompleted",
        async (search, thunkAPI) => {
            const Axios = await Base();
            return apiRequest(Axios.get(`api/v1/driver/orders/delivered?search=${search.searchText}&page=${search.pageNo}`), thunkAPI);
        });


export const getOngoingDeliveries = createAsyncThunk<
    onGoingDeliveryType,
    void,
    { rejectValue: RejectValue }>("delivery/ongoing",
        async (_, thunkAPI) => {
            const Axios = await Base();
            return apiRequest(Axios.get(`api/v1/driver/orders/ongoing`), thunkAPI);
        });


export const searchOngoingDeliveries = createAsyncThunk<
    Delivery,
    { searchText: string },
    { rejectValue: RejectValue }>("delivery/searchOngoing",
        async (search, thunkAPI) => {
            const Axios = await Base();
            return apiRequest(Axios.get(`api/v1/driver/orders/ongoing?search=${search.searchText}`), thunkAPI);
        });

export const cancelDelivery = createAsyncThunk<
    MessageProp,
    PropId,
    { rejectValue: RejectValue }>("delivery/cancel",
        async (no, thunkAPI) => {
            const Axios = await Base();
            return apiRequest(Axios.get(`api/v1/driver/orders/${no.id}/cancel`), thunkAPI);
        });


export const startDelivery = createAsyncThunk<
    void,
    PropId,
    { rejectValue: RejectValue }>("delivery/start",
        async (no, thunkAPI) => {
            const Axios = await Base();
            return apiRequest(Axios.post(`api/v1/driver/orders/${no.id}/change_status`, { status: 2 }), thunkAPI);
        });

export const startAllDelivery = createAsyncThunk<
    void,
    Location,
    { rejectValue: RejectValue }>("delivery/startAll",
        async (data, thunkAPI) => {
            const Axios = await Base();
            return apiRequest(Axios.post(`api/v1/driver/orders/all/start`, data), thunkAPI);
        });

export const startMultipleDelivery = createAsyncThunk<
    void,
    Array<number>,
    { rejectValue: RejectValue }>("delivery/multiple",
        async (ids, thunkAPI) => {
            const Axios = await Base();
            return apiRequest(Axios.post(`api/v1/driver/orders/start`, {orders: ids}), thunkAPI);
        });


export const pauseDelivery = createAsyncThunk<
    void,
    PropId,
    { rejectValue: RejectValue }>("delivery/pause",
        async (no, thunkAPI) => {
            const Axios = await Base();
            return apiRequest(Axios.post(`api/v1/driver/orders/${no.id}/change_status`, { status: 1 }), thunkAPI);
        });

export const endDelivery = createAsyncThunk<
    MessageProp,
    PropId,
    { rejectValue: RejectValue }>("delivery/end",
        async (data, thunkAPI) => {
            const Axios = await Base();
            return apiRequest(Axios.post(`api/v1/driver/orders/${data.id}/change_status`, { status: 3,...data, }), thunkAPI);
        });


        export const updateCustomerStoreCord = createAsyncThunk<
        void,
        LocationUpdate,
        { rejectValue: RejectValue }>("store/update",
            async (data, thunkAPI) => {
                const Axios = await Base();
                return apiRequest(Axios.post(`api/v1/stores/${data.store_id}/location/update`, data), thunkAPI);
            }); 


        // this is where i start that of the return
        // export const getAllReturnDeliveries = createAsyncThunk<
        //     ReturnDeliveryData,
        //     PropId,
        //     { rejectValue: RejectValue }>("delivery/return",
        //         async (no, thunkAPI) => {
        //             const Axios = await Base();
        //             return apiRequest(Axios.get(`api/v1/driver/product_returns?page=${no.id}`), thunkAPI);
        //         });
            export const getAllReturnDeliveries = createAsyncThunk<
                ReturnDeliveryData,
                PropIdSearch,
                { rejectValue: RejectValue }
            >(
                "delivery/return",
                async (no, thunkAPI) => {
                    const Axios = await Base();
            console.log("Harrison this is the Axios header",Axios.defaults.headers); // See if Authorization is there
                    // 🔍 Debugging full request URL
                    console.log("🔗 Full URL:", Axios.defaults.baseURL + `api/v1/driver/product_returns?page=${no.id}&search=${no.search}`);

                    return apiRequest(
                        Axios.get(`api/v1/driver/product_returns?page=${no.id}&status=0&search=${no.search}`),
                        thunkAPI
                    );
                }
            );



        // this is where i start that of the return
        export const getProductReturnCount = createAsyncThunk<
            CountData,
            void,
            { rejectValue: RejectValue }>("return/count",
                async (_, thunkAPI) => {
                    const Axios = await Base();
                    return apiRequest(Axios.get(`api/v1/driver/product_returns/count`), thunkAPI);
                });

                // https://staging.remedial.health/api/v1/product_returns/{productReturnId}/show.

        export const viewProductImage = createAsyncThunk<
            MessageProp,
            PropId,
            { rejectValue: RejectValue }>("product/return",
                async (no, thunkAPI) => {
                    const Axios = await Base();
                     return apiRequest(Axios.get(`api/v1/product_returns/${no.id}/show`), thunkAPI);
                    // return apiRequest(Axios.get(`api/v1/driver/orders/${no.id}/cancel`), thunkAPI);
                });

              

        export const toPickUpLocation = createAsyncThunk<
        void,
        PropId,
        { rejectValue: RejectValue }>("goingto/pickup/location",
            async (no, thunkAPI) => {
                const Axios = await Base();
                return apiRequest(Axios.post(`api/v1/driver/product_returns/${no.id}/transit_status`, { transit_status: "4" }), thunkAPI);
            });

        export const toWardHouseLocation = createAsyncThunk<
        void,
        PropId,
        { rejectValue: RejectValue }>("goingto/warehouse/location",
            async (no, thunkAPI) => {
                const Axios = await Base();
                return apiRequest(Axios.post(`api/v1/driver/product_returns/${no.id}/transit_status`, { transit_status: "1" }), thunkAPI);
            });
    
         export const completeProductReturn = createAsyncThunk<
        void,
        PropId,
        { rejectValue: RejectValue }>("reached/warehouse/location",
            async (no, thunkAPI) => {
                const Axios = await Base();
                return apiRequest(Axios.post(`api/v1/driver/product_returns/${no.id}/transit_status`, { transit_status: "3" }), thunkAPI);
            });


