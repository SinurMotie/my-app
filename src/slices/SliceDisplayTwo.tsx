import { createSlice } from "@reduxjs/toolkit";
export const displayTwo = createSlice({
    name : 'displayChange',
    initialState:{
        none: 'none',
        block : 'block'
    },reducers : {
        click2 :(state)=>{
            state.none = state.none === 'none' ? 'block' : 'none'
            state.block = state.block === 'block' ? 'none' : 'block'
        }
    }
})
export const {click2} = displayTwo.actions;
export default displayTwo.reducer