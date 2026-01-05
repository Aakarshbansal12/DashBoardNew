import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { axiosInstance } from '../components/Config'

export const fetchUsers = createAsyncThunk(
    "fetchUsers",
    async ({ page , limit  }) => {
        const res = await axiosInstance.get(`/getAllUser?page=${page}&limit=${limit}`);
        return res.data;
    }
);
export const updateUserStatus = createAsyncThunk(
    "updateUserStatus",
    async (id) => {
        const res = await axiosInstance.post(`/updateStatus/${id}`);
        return { id, status: res.data.status }; 
    }
);
export const deleteUser = createAsyncThunk(
    "deleteUser",
    async (id) => {
        const res = await axiosInstance.post(`/deleteUser/${id}`);
        return id;
    }
);

const postSlice = createSlice({
    name: "users",
    initialState: {
        data: [],
        loading: false,
        error: null,
        totalPages: 1,
        currentPage: 1,
    },

    extraReducers: (builder) => {
        builder
            .addCase(fetchUsers.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchUsers.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload.data;   // rows
                state.totalPages = action.payload.totalPages;
                state.currentPage = action.payload.currentPage;
            })
            .addCase(fetchUsers.rejected, (state) => {
                state.loading = false;
                state.error = "Failed to fetch Users";
            })
            .addCase(updateUserStatus.fulfilled, (state, action) => {
                const { id, status } = action.payload;

                state.data = state.data.map((user) =>
                    user.id === id ? { ...user, status: String(status) } : user
                );
            })
            .addCase(deleteUser.fulfilled, (state, action) => {
                const id = action.payload;     
                state.data = state.data.filter(user => user.id !== id);
            });


    },
});

export default postSlice.reducer