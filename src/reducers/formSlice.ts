import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { type FormFields } from '../constants/constants';

const initialState:FormFields = {
    userName:'',
    email:'',
    phone:'',
    company:'',
    message:[],
    source:''
}

export const formSlice = createSlice({
    name:'form',
    initialState,
    reducers:{
        setUserName: (state, action:PayloadAction<string>) =>{
            return {...state, userName:action.payload}
        },
        setEmail: (state, action:PayloadAction<string>) =>{
            return {...state, email:action.payload}
        },
        setPhone: (state, action:PayloadAction<string>) =>{
            return {...state, phone:action.payload}
        },
        setCompany: (state, action:PayloadAction<string>) =>{
            return {...state, company:action.payload}
        },
        setMessages: (state, action:PayloadAction<string[]>) =>{
            return {...state, ...action.payload}
        },
        setSource: (state, action:PayloadAction<string>) =>{
            return {...state, source:action.payload}
        },
        resetForm: () => {return initialState}
    }
})

export const { setUserName, setEmail, setPhone, setCompany, setMessages, setSource, resetForm } = formSlice.actions;
export default formSlice.reducer