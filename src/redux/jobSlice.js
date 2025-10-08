import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";


export const fetchAllJobs = createAsyncThunk(
    'jobs/fetchAllJobs',
    async (searchQuery = "", { rejectWithValue }) => {
        try {
            const response = await axios.get(`${API_BASE_URL}/job/get?keyword=${searchQuery}`, { withCredentials: true });
            return response.data.jobs;
        } catch (error) {
            return rejectWithValue(error.response.data.message || "Failed to fetch jobs");
        }
    }
);

const jobSlice = createSlice({
    name: "job",
    initialState: {
        allJobs: [],
        status: 'idle',
        error: null,
    },
    reducers: {
        setAllJobs: (state, action) => {
            state.allJobs = action.payload;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchAllJobs.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchAllJobs.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.allJobs = action.payload;
            })
            .addCase(fetchAllJobs.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            });
    }
});

export const { setAllJobs } = jobSlice.actions;
export default jobSlice.reducer;