import { createSlice } from "@reduxjs/toolkit";
import { jwtDecode } from "jwt-decode";

const authSlice = createSlice({
    name:"auth",
    initialState:{
        token:localStorage.getItem("token") || "",
        user:null,
        isUserLoggedIn: localStorage.getItem("token")?true:false,
        userFullName:""
    },
    reducers:{
        setToken:(state,action)=>{
            const token=action.payload
            console.log(action.payload)
            state.token = token
            state.user = jwtDecode(action.payload)
            state.isUserLoggedIn = true;
            localStorage.setItem("token",token)
        },
        removeToken:(state)=>{
            state.token=""
            state.user=null
            state.isUserLoggedIn=false
            localStorage.removeItem("token")
        }
    }
})
export default authSlice.reducer
export const{setToken,removeToken}=authSlice.actions