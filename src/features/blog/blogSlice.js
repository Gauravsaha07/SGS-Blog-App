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
        const response = await axios.get("https://sgs-api-yt2b.onrender.com/blogs");
        console.log("response of blogs from API:",response)
        return response.data.reverse()
    } catch (error) {
        let message = error.response.data.msg;
        console.error("Ërror :c",error)
        return thunkAPI.rejectWithValue(message)
    }

})

export const fetchBlog = createAsyncThunk("FETCH_BLOG", async (id, thunkAPI) => {
    try {
        // We query by _id explicitly so json-server finds MongoDB IDs
        const response = await axios.get(`https://sgs-api-yt2b.onrender.com/blogs?_id=${id}`)

        // json-server returns an array for query params, so we grab the first element
        if (response.data && response.data.length > 0) {
            console.log("Blog data from API: ",response.data);
            return response.data;
        } else {
            console.error("getting error from API")
            return thunkAPI.rejectWithValue("Blog not found")
        }
    } catch (error) {
        let message = error.response?.data?.msg || error.message;
        console.error(`Error while getting data: ${error}`)
        return thunkAPI.rejectWithValue(message)
    }
})

// export const fetchBlog = createAsyncThunk("FETCH_BLOG", async (id, thunkAPI) => {
//     try {
//         // Correct URL with forward slash '/'
//         const response = await axios.get(`https://sgs-api-yt2b.onrender.com/blogs/${id}`)
//         return response.data
//     } catch (error) {
//         let message = error.response?.data?.msg || error.message
//         return thunkAPI.rejectWithValue(message)
//     }
// })

// export const fetchBlog = createAsyncThunk("FETCH_BLOG", async (id, thunkAPI) => {
//     try {
//         const response = await axios.get("/blogs" + id)
//         return response.data
//     } catch (error) {
//         let message = error.response.data.msg
//         return thunkAPI.rejectWithValue(message)
//     }
// })

export const createBlog = createAsyncThunk("CREATE_BLOG", async (formData, thunkAPI) => {
    try {
        // Directly send data without authorization headers
        const response = await axios.post("https://sgs-api-yt2b.onrender.com/blogs", formData)
        return response.data
    } catch (error) {
        let message = error.response?.data?.message || error.message
        return thunkAPI.rejectWithValue(message)
    }
})

// export const createBlog = createAsyncThunk("CREATE_BLOG", async (formData, thunkAPI) => {

//     let token = thunkAPI.getState().auth.user.token
//     console.log(token, "token")
//     let options = {
//         headers: {
//             authorization: `Bearer ${token}`
//         }
//     }

//     try {
//         const response = await axios.post("/blogs", formData, options)
//         return response.data
//     } catch (error) {
//         let message = error.response.data.msg
//         return thunkApi.rejectWithValue(message)
//     }
// })

export const updateBlog = createAsyncThunk("UPDATE_BLOG", async ({ id, updatedData }, thunkAPI) => {
    try {
        const findRes = await axios.get(`https://sgs-api-yt2b.onrender.com/blogs?_id=${id}`)
        const targetItem = findRes.data[0]
        const targetId = targetItem ? targetItem.id || targetItem._id : id

        const response = await axios.patch(`https://sgs-api-yt2b.onrender.com/blogs/${targetId}`, updatedData)
        return response.data
    } catch (error) {
        let message = error.response?.data?.message || error.message
        return thunkAPI.rejectWithValue(message)
    }
})

// export const updateBlog = createAsyncThunk("UPDATE_BLOG", async (updatedBlog, thunkAPI) => {

//     let token = thunkAPI.getState().auth.user.token
//     console.log(token, "token")
//     let options = {
//         headers: {
//             authorization: `Bearer ${token}`
//         }
//     }

//     try {
//         const response = await axios.put(`/blogs/${updatedBlog._id}`, updatedBlog, options)
//         return response.data
//     } catch (error) {
//         let message = error.response.data.msg
//         return thunkAPI.rejectWithValue(message)
//     }
// })

export const removeBlog = createAsyncThunk("REMOVE_BLOG", async (id, thunkAPI) => {
    try {
        // 1. First find the item in json-server to get its internal id
        const findRes = await axios.get(`https://sgs-api-yt2b.onrender.com/blogs?_id=${id}`)
        const targetItem = findRes.data[0]

        // 2. Delete using the item's internal id or fallback to passed id
        const targetId = targetItem ? targetItem.id || targetItem._id : id
        await axios.delete(`https://sgs-api-yt2b.onrender.com/blogs/${targetId}`)

        return id
    } catch (error) {
        let message = error.response?.data?.message || error.message
        return thunkAPI.rejectWithValue(message)
    }
})

// export const removeBlog = createAsyncThunk("REMOVE_BLOG", async (id, thunkAPI) => {
//     console.log(id, "id")
//     let token = thunkAPI.getState().auth.user.token

//     let options = {
//         headers: {
//             authorization: `Bearer ${token}`
//         }
//     }

//     try {
//         const response = await axios.delete(`/blogs/${id}`, options)
//         return response.data
//     } catch (error) {
//         let message = error.response.data.msg
//         return thunkAPI.rejectWithValue(message)
//     }
// })
