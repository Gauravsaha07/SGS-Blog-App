import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios';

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
            .addCase(fetchBlogs.pending, (state) => {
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
            .addCase(fetchBlog.pending, (state) => {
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

            .addCase(createBlog.pending, (state) => {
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

            .addCase(updateBlog.pending, (state) => {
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

            .addCase(removeBlog.pending, (state) => {
                state.blogLoading = true
                state.blogSuccess = false
                state.blogError = false
            })
            .addCase(removeBlog.fulfilled, (state, action) => {
                state.blogLoading = false
                state.blogSuccess = true
                state.blogs = state.blogs.filter(blog => blog._id !== action.payload._id)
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
        const response = await axios.get("/blog");
        return response.data.reverse()
    } catch (error) {
        let message = error.response?.data?.message || error.response?.data?.msg || error.message || "Failed to fetch blogs";
        return thunkAPI.rejectWithValue(message)
    }
})

export const fetchBlog = createAsyncThunk("FETCH_BLOG", async (id, thunkAPI) => {
    try {
        const response = await axios.get(`/blog/${id}`)
        return response.data
    } catch (error) {
        let message = error.response?.data?.message || error.response?.data?.msg || error.message || "Failed to fetch blog";
        return thunkAPI.rejectWithValue(message)
    }
})

export const createBlog = createAsyncThunk("CREATE_BLOG", async (formData, thunkAPI) => {
    try {
        const token = thunkAPI.getState().auth.user?.token
        const config = {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
        const response = await axios.post("/blog", formData, config)
        return response.data
    } catch (error) {
        let message = error.response?.data?.message || error.response?.data?.msg || error.message || "Failed to create blog"
        return thunkAPI.rejectWithValue(message)
    }
})

export const updateBlog = createAsyncThunk("UPDATE_BLOG", async ({ id, updatedData }, thunkAPI) => {
    try {
        const token = thunkAPI.getState().auth.user?.token
        const config = {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
        const response = await axios.put(`/blog/${id}`, updatedData, config)
        return response.data
    } catch (error) {
        let message = error.response?.data?.message || error.response?.data?.msg || error.message || "Failed to update blog"
        return thunkAPI.rejectWithValue(message)
    }
})

export const removeBlog = createAsyncThunk("REMOVE_BLOG", async (id, thunkAPI) => {
    try {
        const token = thunkAPI.getState().auth.user?.token
        const config = {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
        const response = await axios.delete(`/blog/${id}`, config)
        return response.data
    } catch (error) {
        let message = error.response?.data?.message || error.response?.data?.msg || error.message || "Failed to remove blog"
        return thunkAPI.rejectWithValue(message)
    }
})
