import { combineReducers} from "@reduxjs/toolkit";
import {persistReducer} from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
// import createSensitiveStorage from 'redux-persist-sensitive-storage';

import authReducer from "./Auth";
import notificationReducer from "./Notification";
import ratingReducer from "./Rating";

import deliveryReducer from "./Delivery";


const persistConfig = {
    key: 'root',
    storage: AsyncStorage,
    // Only persist essential auth state, exclude transient fields
    whitelist: ['isAuthenticated', 'user'],
    // Don't persist status, errors, update state - these are transient
    // : createSensitiveStorage({
    //     keychainService: 'myKeychain',
    //     sharedPreferencesName: 'mySharedPrefs'
    //   })
};

const persistedReducer = persistReducer(persistConfig, authReducer);

export default combineReducers({
    auth: persistedReducer,
    notification: notificationReducer,
    delivery: deliveryReducer,
    rating: ratingReducer

});