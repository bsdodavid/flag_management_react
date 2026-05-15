import { configureStore } from "@reduxjs/toolkit";
import formReducer from './reducers/formSlice';
import userReducer from './reducers/userSlice';

const store = configureStore({
    reducer:{
        userForms: formReducer,
        userProfile: userReducer
    }
});

export type AppDispatch   = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
export default store;