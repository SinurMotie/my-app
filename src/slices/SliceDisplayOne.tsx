import { createSlice } from "@reduxjs/toolkit";
export const display = createSlice({
    name : 'displayChange',
    initialState:{
        none: 'none',
        block : 'block'
    },reducers : {
        click :(state)=>{
            state.none = state.none === 'none' ? 'block' : 'none'
            state.block = state.block === 'block' ? 'none' : 'block'
        },
        clickPayload :(state, disAction)=>{
            state.block = disAction.payload
            state.none = disAction.payload
        }
    }
})
export const {click , clickPayload} = display.actions;
export default display.reducer