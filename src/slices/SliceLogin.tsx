import { createSlice } from "@reduxjs/toolkit";
export const isLogin = createSlice({
    name : 'login',
    initialState:{
         userEmail: 'null',
         userPass: 'null'
    },reducers : {
        passCode :(state, userIdAction)=>{
            state.userPass = userIdAction.payload
        },emailCode :(state, userIdAction)=>{
            state.userEmail = userIdAction.payload
        }
    }
})
export const {passCode,emailCode} = isLogin.actions;
export default isLogin.reducer