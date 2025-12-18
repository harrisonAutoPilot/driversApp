import { createSlice, } from "@reduxjs/toolkit";

import {
    getAllDeliveries, getOngoingDeliveries, getPendingDeliveries,
    getCompletedDeliveries, startDelivery, pauseDelivery, endDelivery, cancelDelivery, startAllDelivery, searchAllDeliveries,
    searchPendingDeliveries, searchCompletedDeliveries, searchOngoingDeliveries, startMultipleDelivery,updateCustomerStoreCord,getAllReturnDeliveries,
    getProductReturnCount,toPickUpLocation,toWardHouseLocation,completeProductReturn,viewProductImage
} from "Request/Delivery";
import { InitialStateDelivery, Delivery, DeliveryData,ReturnData, ReturnDeliveryData, onGoingDeliveryType,CountData, ProductData } from './Redux-Types';
import dict from "Helper/Dict";



const initialState: InitialStateDelivery = {
    delivery: <Delivery>{ data: [], meta: { current_page: 0, last_page: 0, total: 0 } },
    returnDeliveryData: <ReturnDeliveryData>{ data: [], meta: { current_page: 0, last_page: 0, total: 0 } },
    completedDelivery: <Delivery>{ data: [], meta: { current_page: 0, last_page: 0, total: 0 } },
    pendingDelivery: <Delivery>{ data: [], meta: { current_page: 0, last_page: 0, total: 0 } },
    onGoingDelivery: <onGoingDeliveryType>{ data: [] },
    searchAll: <Delivery>{ data: [], meta: { current_page: 0, last_page: 0, total: 0 } },
    searchPending: <Delivery>{ data: [], meta: { current_page: 0, last_page: 0, total: 0 } },
    searchCompleted: <Delivery>{ data: [], meta: { current_page: 0, last_page: 0, total: 0 } },
    searchOngoing: <Delivery>{ data: [], meta: { current_page: 0, last_page: 0, total: 0 } },
    getProductReturnCountData: <CountData>{},
    viewProductImageData:<ProductData>{},
    searchAllStatus: 'idle',
    searchPendingStatus: "idle",
    searchCompletedStatus: "idle",
    searchOngoingStatus: "idle",
    pendingStatus: "idle",
    completedStatus: "idle",
    onGoingDeliveryStatus: "idle",
    cancelDeliveryStatus: "idle",
    pauseDeliveryStatus: "idle",
    startDeliveryStatus: "idle",
    toPickUpLocationStatus:"idle",
    toWardHouseLocationStatus:"idle",
    completeProductReturnStatus:"idle",
    getProductReturnCountStatus:"idle",
    endDeliveryStatus: "idle",
    status: 'idle',
    errors: undefined,
    listAllDelivery: <DeliveryData[]>[],
    cancelDeliveryData: null,

    startAllDeliveryStatus: "idle",
    startAllDeliveryData: null,
    startMultipleDeliveryStatus: "idle",

    updateCustomerStoreCordStatus: "idle",
    updateCustomerStoreCordData: null,
    updateCustomerStoreCordErrors: undefined,

    returnDeliveryStatus: "idle",
    viewProductImageStatus:"idle",
    returnDeliveryErrors: undefined,
    
};


export const deliverySlice = createSlice({
    name: "delivery",
    initialState,
    reducers: {
        cleanup: (state) => {
            state.status = "idle";
            state.errors = undefined;
            state.delivery = <Delivery>{ data: [], meta: { current_page: 0, last_page: 0, total: 0 } };
            state.completedDelivery = <Delivery>{ data: [], meta: { current_page: 0, last_page: 0, total: 0 } };
            state.pendingDelivery = <Delivery>{ data: [], meta: { current_page: 0, last_page: 0, total: 0 } };
            state.onGoingDelivery = <onGoingDeliveryType>{ data: [] }
        },
        cleanStartDelivery: (state) => {
            state.startDeliveryStatus = "idle"
            state.errors = undefined
        },

        cleanToPickUpLocationStatus: (state) => {
            state.toPickUpLocationStatus = "idle"
            state.errors = undefined
        },

        cleanToWareHouseLocationStatus: (state) => {
            state.toWardHouseLocationStatus = "idle"
            state.errors = undefined
        },
         cleanCompleteProductReturn: (state) => {
            state.completeProductReturnStatus = "idle"
            state.errors = undefined
        },

        

        cleanMultipleStartDelivery: (state) => {
            state.startMultipleDeliveryStatus = "idle"
            state.errors = undefined
        },

         cleanGetProductReturnCount: (state) => {
            state.getProductReturnCountStatus = "idle"
            state.getProductReturnCountData = null
            state.errors = undefined
        },
            
        cleanPauseDelivery: (state) => {
            state.pauseDeliveryStatus = "idle"
            state.errors = undefined
        },
        cleanCancelDelivery: (state) => {
            state.cancelDeliveryStatus = "idle"
            state.errors = undefined
            state.cancelDeliveryData = null
            state.endDeliveryStatus = "idle"
        },
        cleanUpdateCustomerStoreCord: (state) => {
            state.updateCustomerStoreCordStatus = "idle"
            state.updateCustomerStoreCordErrors = undefined
            state.updateCustomerStoreCordData = null
        
        },
        cleanPendingDelivery: (state) => {
            state.pendingStatus = "idle"
            state.pendingDelivery = <Delivery>{ data: [], meta: { current_page: 0, last_page: 0, total: 0 } }
        },
        cleanCompletedDelivery: (state) => {
            state.completedStatus = "idle"
            state.completedDelivery = <Delivery>{ data: [], meta: { current_page: 0, last_page: 0, total: 0 } }
        },
        cleanAllDelivery: (state) => {
            state.status = "idle"
            state.delivery = <Delivery>{ data: [], meta: { current_page: 0, last_page: 0, total: 0 } }
        },
        cleanAllReturnDelivery: (state) => {
        state.returnDeliveryStatus = "idle"
        state.returnDeliveryData = <ReturnDeliveryData>{ data: [], meta: { current_page: 0, last_page: 0, total: 0 } }
        },
        addLocationToOngoindDelivery: (state, { payload }) => {
            state.onGoingDelivery = payload
        },
        cleanSearchAll: (state) => {
            state.searchAllStatus = "idle"
            state.searchAll = <Delivery>{ data: [], meta: { current_page: 0, last_page: 0, total: 0 } }
        },
        cleanSearchPending: (state) => {
            state.searchPendingStatus = "idle"
            state.searchPending = <Delivery>{ data: [], meta: { current_page: 0, last_page: 0, total: 0 } }
        },
        cleanSearchCompleted: (state) => {
            state.searchCompletedStatus = "idle"
            state.searchCompleted = <Delivery>{ data: [], meta: { current_page: 0, last_page: 0, total: 0 } }
        },
        cleanSearchOngoing: (state) => {
            state.searchOngoingStatus = "idle"
            state.searchOngoing = <Delivery>{ data: [], meta: { current_page: 0, last_page: 0, total: 0 } }
        }

    },
    extraReducers: builder => {
        builder
            .addCase(getCompletedDeliveries.pending, state => {
                state.completedStatus = "pending";
                state.errors = undefined;
            })
            .addCase(getCompletedDeliveries.fulfilled, (state, action) => {
                state.completedDelivery = { meta: action.payload.meta, data: dict([...state.completedDelivery.data], action.payload.data) };
                state.completedStatus = "success";
            })
            .addCase(getCompletedDeliveries.rejected, (state, { payload }) => {
                state.completedStatus = "failed";
                state.errors = payload;
            })

        builder
            .addCase(searchCompletedDeliveries.pending, state => {
                state.searchCompletedStatus = "pending";
                state.errors = undefined;
            })
            .addCase(searchCompletedDeliveries.fulfilled, (state, action) => {
                state.searchCompleted = { meta: action.payload.meta, data: dict([...state.searchCompleted.data], action.payload.data) };
                state.searchCompletedStatus = "success";
            })
            .addCase(searchCompletedDeliveries.rejected, (state, { payload }) => {
                state.searchCompletedStatus = "failed";
                state.errors = payload;
            })

        builder
            .addCase(getAllDeliveries.pending, state => {
                state.status = "pending";
                state.errors = undefined;
            })
            .addCase(getAllDeliveries.fulfilled, (state, action) => {
                state.delivery = { meta: action.payload.meta, data: dict([...state.delivery.data], action.payload.data) };
                state.status = "success";
            })
            .addCase(getAllDeliveries.rejected, (state, { payload }) => {
                state.status = "failed";
                state.errors = payload;
            })


         builder
            .addCase(getAllReturnDeliveries.pending, state => {
                state.returnDeliveryStatus = "pending";
                state.returnDeliveryErrors = undefined;
            })
            .addCase(getAllReturnDeliveries.fulfilled, (state, action) => {
                
                // state.returnDeliveryData = action.payload
                state.returnDeliveryData = { meta: action.payload.meta, data: dict([...state.returnDeliveryData.data], action.payload.data) };
                state.returnDeliveryStatus = "success";
            })
            .addCase(getAllReturnDeliveries.rejected, (state, { payload }) => {
                state.returnDeliveryStatus = "failed";
                state.returnDeliveryErrors = payload;
            })
        


        builder
            .addCase(searchAllDeliveries.pending, state => {
                state.searchAllStatus = "pending";
                state.errors = undefined;
            })
            .addCase(searchAllDeliveries.fulfilled, (state, action) => {
                state.searchAll = { meta: action.payload.meta, data: dict([...state.searchAll.data], action.payload.data) };
                state.searchAllStatus = "success";
            })
            .addCase(searchAllDeliveries.rejected, (state, { payload }) => {
                state.searchAllStatus = "failed";
                state.errors = payload;
            })

        builder
            .addCase(getOngoingDeliveries.pending, state => {
                state.onGoingDeliveryStatus = "pending";
                state.errors = undefined;
                state.onGoingDelivery = { data: [] };
            })
            .addCase(getOngoingDeliveries.fulfilled, (state, action) => {
                state.onGoingDelivery = action.payload;
                state.onGoingDeliveryStatus = "success";
            })
            .addCase(getOngoingDeliveries.rejected, (state, { payload }) => {
                state.onGoingDeliveryStatus = "failed";
                state.errors = payload;
            })

        builder
            .addCase(searchOngoingDeliveries.pending, state => {
                state.searchOngoingStatus = "pending";
                state.errors = undefined;
            })
            .addCase(searchOngoingDeliveries.fulfilled, (state, action) => {
                state.searchOngoing = { meta: action.payload.meta, data: dict([...state.searchOngoing.data], action.payload.data) };
                state.searchOngoingStatus = "success";
            })
            .addCase(searchOngoingDeliveries.rejected, (state, { payload }) => {
                state.searchOngoingStatus = "failed";
                state.errors = payload;
            })

        builder
            .addCase(getPendingDeliveries.pending, state => {
                state.pendingStatus = "pending";
                state.errors = undefined;
            })
            .addCase(getPendingDeliveries.fulfilled, (state, action) => {
                state.pendingDelivery = { meta: action.payload.meta, data: dict([...state.pendingDelivery.data], action.payload.data) };
                state.pendingStatus = "success";
            })
            .addCase(getPendingDeliveries.rejected, (state, { payload }) => {
                state.pendingStatus = "failed";
                state.errors = payload;
            })

        builder
            .addCase(searchPendingDeliveries.pending, state => {
                state.searchPendingStatus = "pending";
                state.errors = undefined;
            })
            .addCase(searchPendingDeliveries.fulfilled, (state, action) => {
                state.searchPending = { meta: action.payload.meta, data: dict([...state.searchPending.data], action.payload.data) };
                state.searchPendingStatus = "success";
            })
            .addCase(searchPendingDeliveries.rejected, (state, { payload }) => {
                state.searchPendingStatus = "failed";
                state.errors = payload;
            })

        builder
            .addCase(cancelDelivery.pending, state => {
                state.cancelDeliveryStatus = "pending";
                state.cancelDeliveryData = null;
                state.errors = undefined;
            })
            .addCase(cancelDelivery.fulfilled, (state, action) => {
                state.cancelDeliveryData = action.payload.message;
                state.cancelDeliveryStatus = "success";
            })
            .addCase(cancelDelivery.rejected, (state, { payload }) => {
                state.cancelDeliveryStatus = "failed";
                state.errors = payload;
            })

        builder
            .addCase(endDelivery.pending, state => {
                state.endDeliveryStatus = "pending";
                state.errors = undefined;
            })
            .addCase(endDelivery.fulfilled, (state, action) => {
                state.endDeliveryStatus = "success";
            })
            .addCase(endDelivery.rejected, (state, { payload }) => {
                state.endDeliveryStatus = "failed";
                state.errors = payload;
            })

        builder
            .addCase(startDelivery.pending, state => {
                state.startDeliveryStatus = "pending";
                state.errors = undefined;
            })
            .addCase(startDelivery.fulfilled, (state, action) => {
                state.startDeliveryStatus = "success";
            })
            .addCase(startDelivery.rejected, (state, { payload }) => {
                state.startDeliveryStatus = "failed";
                state.errors = payload;
            })

            builder
            .addCase(startMultipleDelivery.pending, state => {
                state.startMultipleDeliveryStatus = "pending";
                state.errors = undefined;
            })
            .addCase(startMultipleDelivery.fulfilled, (state) => {
                state.startMultipleDeliveryStatus = "success";
            })
            .addCase(startMultipleDelivery.rejected, (state, { payload }) => {
                state.startMultipleDeliveryStatus = "failed";
                state.errors = payload;
            })

        builder
            .addCase(startAllDelivery.pending, state => {
                state.startAllDeliveryStatus = "pending";
                state.errors = undefined;
            })
            .addCase(startAllDelivery.fulfilled, (state, { payload }) => {
                state.startAllDeliveryStatus = "success";
            })
            .addCase(startAllDelivery.rejected, (state, { payload }) => {
                state.startAllDeliveryStatus = "failed";
                state.errors = payload;
            })

        
        builder
            .addCase(pauseDelivery.pending, state => {
                state.pauseDeliveryStatus = "pending";
                state.errors = undefined;
            })
            .addCase(pauseDelivery.fulfilled, (state, action) => {
                state.pauseDeliveryStatus = "success";
            })
            .addCase(pauseDelivery.rejected, (state, { payload }) => {
                state.pauseDeliveryStatus = "failed";
                state.errors = payload;
            
            })


            builder
            .addCase(updateCustomerStoreCord.pending, state => {
                state.updateCustomerStoreCordStatus = "pending";
                state.updateCustomerStoreCordErrors = undefined;
            })
            .addCase(updateCustomerStoreCord.fulfilled, (state, { payload }) => {
                state.updateCustomerStoreCordStatus = "success";
            })
            .addCase(updateCustomerStoreCord.rejected, (state, { payload }) => {
                state.updateCustomerStoreCordStatus = "failed";
                state.updateCustomerStoreCordErrors = payload;
            })


        builder
            .addCase(getProductReturnCount.pending, state => {
                state.getProductReturnCountStatus = "pending";
                state.getProductReturnCountData = null;
                state.errors = undefined;
            })
            .addCase(getProductReturnCount.fulfilled, (state, action) => {
                state.getProductReturnCountData = action.payload;
                state.getProductReturnCountStatus = "success";
            })
            .addCase(getProductReturnCount.rejected, (state, { payload }) => {
                state.getProductReturnCountStatus = "failed";
                state.errors = payload;
            })

    
        builder
            .addCase(toPickUpLocation.pending, state => {
                state.toPickUpLocationStatus = "pending";
                state.errors = undefined;
            })
            .addCase(toPickUpLocation.fulfilled, (state, action) => {
                state.toPickUpLocationStatus = "success";
            })
            .addCase(toPickUpLocation.rejected, (state, { payload }) => {
                state.toPickUpLocationStatus = "failed";
                state.errors = payload;
            })

        builder
            .addCase(toWardHouseLocation.pending, state => {
                state.toWardHouseLocationStatus = "pending";
                state.errors = undefined;
            })
            .addCase(toWardHouseLocation.fulfilled, (state, action) => {
                state.toWardHouseLocationStatus = "success";
            })
            .addCase(toWardHouseLocation.rejected, (state, { payload }) => {
                state.toWardHouseLocationStatus = "failed";
                state.errors = payload;
            })

        builder
            .addCase(completeProductReturn.pending, state => {
                state.completeProductReturnStatus = "pending";
                state.errors = undefined;
            })
            .addCase(completeProductReturn.fulfilled, (state, action) => {
                state.completeProductReturnStatus = "success";
            })
            .addCase(completeProductReturn.rejected, (state, { payload }) => {
                state.completeProductReturnStatus = "failed";
                state.errors = payload;
            })
            
        builder
            .addCase(viewProductImage.pending, state => {
                state.viewProductImageStatus = "pending";
                state.errors = undefined;
            })
            .addCase(viewProductImage.fulfilled, (state, action) => {
                state.viewProductImageData = action.payload;
                state.viewProductImageStatus = "success";
            })
            .addCase(viewProductImage.rejected, (state, { payload }) => {
                state.viewProductImageStatus = "failed";
                state.errors = payload;
            })





    }
});

export const { cleanup, cleanStartDelivery, cleanPauseDelivery, cleanCancelDelivery,
    cleanPendingDelivery, cleanCompletedDelivery, cleanAllDelivery, addLocationToOngoindDelivery, cleanSearchAll,
    cleanSearchPending, cleanSearchCompleted, cleanSearchOngoing, cleanMultipleStartDelivery,
    cleanUpdateCustomerStoreCord,cleanAllReturnDelivery,cleanToPickUpLocationStatus,cleanToWareHouseLocationStatus,cleanCompleteProductReturn,cleanGetProductReturnCount
} = deliverySlice.actions

export default deliverySlice.reducer;