import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios';
import api from '../../utils/api';

const userExists = JSON.parse(localStorage.getItem('user'))


const initialState = {
  user: userExists || null,
  isLoading: false,
  isSuccess: false,
  isError: false,
  message: ""
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state, action) => {
        state.isLoading = true
        state.isSuccess = false
        state.isError = false
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false
        state.isSuccess = true
        state.user = action.payload
        state.isError = false
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false
        state.isSuccess = false
        state.isError = true
        state.message = action.payload
      })

      .addCase(loginUser.pending, (state, action) => {
        state.isLoading = true
        state.isSuccess = false
        state.isError = false
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false
        state.isSuccess = true
        state.user = action.payload
        state.isError = false
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false
        state.isSuccess = false
        state.isError = true
        state.message = action.payload
      })

      .addCase(logOutUser.fulfilled, (state, action) => {
        state.isLoading = false
        state.isSuccess = false
        state.isError = false
        state.message = ""
        state.user = null
      })
  }
});

export const { } = authSlice.actions

export default authSlice.reducer



export const registerUser = createAsyncThunk("AUTH/REGISTER", async (formData, thunkApi) => {
  try {
    const response = await api.post("/api/auth/register", formData)
    localStorage.setItem('user', JSON.stringify(response.data))
    return response.data
  } catch (error) {
    let message = error.response.data.msg
    return thunkApi.rejectWithValue(message)
  }
})


export const loginUser = createAsyncThunk("AUTH/LOGIN", async (formData, thunkApi) => {
  try {
    const response = await api.post("/api/auth/login", formData)
    localStorage.setItem('user', JSON.stringify(response.data))
    return response.data
  } catch (error) {
    let message = error.response.data.msg
    return thunkApi.rejectWithValue(message)
  }
})


export const logOutUser = createAsyncThunk("AUTH/LOGOUT", async () => {
  localStorage.removeItem('user')
})