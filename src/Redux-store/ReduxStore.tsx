import { configureStore } from "@reduxjs/toolkit";
import displayReducer from '../slices/SliceDisplayOne'
export const Storage = configureStore({
    reducer:{
        display: displayReducer,
    }
})
export type RootState = ReturnType<typeof Storage.getState>;
export type appDispatch = typeof Storage.dispatch