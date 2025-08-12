import { createSlice } from "@reduxjs/toolkit";
export const status = createSlice({
    name : 'StatusSiguation',
    initialState:{
        id : 'null'
    },reducers : {
        statusCode :(state, statusAction)=>{
            state.id = statusAction.payload
        }
    }
})
export const {statusCode} = status.actions;
export default status.reducer