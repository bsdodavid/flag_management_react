import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const LOGIN_USER_API = `${import.meta.env.VITE_API_BASE_URL}/auth/login`;

type Login = {
    email: string,
    password: string
}

interface User {
    _id: string,
    employee_id: string,
    first_name: string,
    last_name: string,
    dob: string,
    email: string,
    pwd: string,
    role: string,
    created_at: string
}

interface InitState {
    user: User | null,
    loading: boolean,
    error: string | null,
    isAuthenticated: boolean
}

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (loginData:Login, thunkAPI) => {
    try {
      const response = await axios.post(
        LOGIN_USER_API,
        loginData
      );

      return response.data;
    } catch (error:any) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message ||
        "Login failed"
      );
    }
  }
);

const authSlice = createSlice({
  name: "auth",

  initialState: {
    user: null,
    loading: false,
    error: null,
    isAuthenticated: false
  },

  reducers: {
    logout: (state:InitState) => {
      state.user = null;
      state.isAuthenticated = false;
    }
  },

  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.data;
        state.isAuthenticated = true;
      })

      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;