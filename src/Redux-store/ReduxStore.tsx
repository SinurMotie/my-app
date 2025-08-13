import { configureStore } from "@reduxjs/toolkit";
import displayReducer from '../slices/SliceDisplayOne'
import statusReducer from '../slices/SliceStatus'
import userIdReducer from '../slices/SliceLogin'
import  displayTwoReducer from "../slices/SliceDisplayTwo";
export const Storage = configureStore({
    reducer:{
        display: displayReducer,
        status : statusReducer,
        displayTwo: displayTwoReducer,
        userId : userIdReducer
    }
})
export type RootState = ReturnType<typeof Storage.getState>;
export type appDispatch = typeof Storage.dispatch