import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios';
import api from '../../utils/api';

const initialState = {
    blogs: [],
    blog: {},
    edit: { blog: {}, isEdit: false },
    blogLoading: false,
    blogSuccess: false,
    blogError: false,
    blogErrorMessage: ""
}

const blogSlice = createSlice({
    name: "blog",
    initialState,
    reducers: {
        editBlog: (state, action) => {
            return {
                ...state,
                edit: { blog: action.payload, isEdit: true }
            }
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchBlogs.pending, (state, action) => {
                state.blogLoading = true
                state.blogSuccess = false
                state.blogError = false
            })
            .addCase(fetchBlogs.fulfilled, (state, action) => {
                state.blogLoading = false
                state.blogSuccess = true
                state.blogs = action.payload
                state.blogError = false
            })
            .addCase(fetchBlogs.rejected, (state, action) => {
                state.blogLoading = false
                state.blogSuccess = false
                state.blogError = true
                state.blogErrorMessage = action.payload
            })
            .addCase(fetchBlog.pending, (state, action) => {
                state.blogLoading = true
                state.blogSuccess = false
                state.blogError = false
            })
            .addCase(fetchBlog.fulfilled, (state, action) => {
                state.blogLoading = false
                state.blogSuccess = true
                state.blog = action.payload
                state.blogError = false
            })
            .addCase(fetchBlog.rejected, (state, action) => {
                state.blogLoading = false
                state.blogSuccess = false
                state.blogError = true
                state.blogErrorMessage = action.payload
            })

            .addCase(createBlog.pending, (state, action) => {
                state.blogLoading = true
                state.blogSuccess = false
                state.blogError = false
            })
            .addCase(createBlog.fulfilled, (state, action) => {
                state.blogLoading = false
                state.blogSuccess = true
                state.blogs = [action.payload, ...state.blogs]
                state.blogError = false
            })
            .addCase(createBlog.rejected, (state, action) => {
                state.blogLoading = false
                state.blogSuccess = false
                state.blogError = true
                state.blogErrorMessage = action.payload
            })

            .addCase(updateBlog.pending, (state, action) => {
                state.blogLoading = true
                state.blogSuccess = false
                state.blogError = false
            })
            .addCase(updateBlog.fulfilled, (state, action) => {
                state.blogLoading = false
                state.blogSuccess = true
                state.blogs = state.blogs.map(blog => blog._id === action.payload._id ? action.payload : blog)
                state.edit = { blog: {}, isEdit: false }
                state.blogError = false
            })
            .addCase(updateBlog.rejected, (state, action) => {
                state.blogLoading = false
                state.blogSuccess = false
                state.blogError = true
                state.blogErrorMessage = action.payload
            })

            .addCase(removeBlog.pending, (state, action) => {
                state.blogLoading = true
                state.blogSuccess = false
                state.blogError = false
            })
            .addCase(removeBlog.fulfilled, (state, action) => {
                state.blogLoading = false
                state.blogSuccess = true
                state.blogs = state.blogs.filter(blog => blog._id != action.payload._id)
                state.blogError = false
            })
            .addCase(removeBlog.rejected, (state, action) => {
                state.blogLoading = false
                state.blogSuccess = false
                state.blogError = true
                state.blogErrorMessage = action.payload
            })

    }
});

export const { editBlog } = blogSlice.actions

export default blogSlice.reducer

export const fetchBlogs = createAsyncThunk("FETCH_BLOGS", async (_, thunkAPI) => {

    try {
        const response = await api.get("/api/blogs")
        return response.data.reverse()
    } catch (error) {
        let message = error.response.data.msg
        return thunkApi.rejectWithValue(message)
    }

})

export const fetchBlog = createAsyncThunk("FETCH_BLOG", async (id, thunkAPI) => {
    try {
        const response = await api.get("/api/blogs/" + id)
        return response.data
    } catch (error) {
        let message = error.response.data.msg
        return thunkApi.rejectWithValue(message)
    }
})

export const createBlog = createAsyncThunk("CREATE_BLOG", async (formData, thunkAPI) => {

    let token = thunkAPI.getState().auth.user.token

    let options = {
        headers: {
            authorization: `Bearer ${token}`
        }
    }

    try {
        const response = await api.post("/api/blogs/", formData, options)
        return response.data
    } catch (error) {
        let message = error.response.data.msg
        return thunkApi.rejectWithValue(message)
    }
})

export const updateBlog = createAsyncThunk("UPDATE_BLOG", async (updatedBlog, thunkAPI) => {

    let token = thunkAPI.getState().auth.user.token
    console.log(token , "token")
    let options = {
        headers: {
            authorization: `Bearer ${token}`
        }
    }

    try {
        const response = await api.put(`/api/blogs/${updatedBlog._id}`, updatedBlog, options)
        return response.data
    } catch (error) {
        let message = error.response.data.msg
        return thunkApi.rejectWithValue(message)
    }
})

export const removeBlog = createAsyncThunk("REMOVE_BLOG", async ( id, thunkAPI) => {
    console.log(id , "id")
    let token = thunkAPI.getState().auth.user.token

    let options = {
        headers: {
            authorization: `Bearer ${token}`
        }
    }

    try {
        const response = await api.delete(`/api/blogs/${id}`, options)
        return response.data
    } catch (error) {
        let message = error.response.data.msg
        return thunkApi.rejectWithValue(message)
    }
})
