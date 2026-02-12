import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { API_BASE_URL, ENDPOINTS } from "../../utils/Constent";

import axios from "axios";
export const fetchBooks = createAsyncThunk(
  "books/fetchBooks",
  async () => {
           let response = await axios.get(`${API_BASE_URL}/${ENDPOINTS.BOOKS}`); 
           return response.data;   
  },
);



const booksSlice = createSlice({
  name: "books",
  initialState: {
    searchResults: [],
    bookDetails: {},    
    loading: false,
    error: null,
    totalResults: 0,
    currentPage: 1,
  },


  
  reducers: {
 
  },
  extraReducers: (builder) => {
    builder
        .addCase(fetchBooks.pending, (state) => {   
            state.loading = true;
            state.error = null;
        }
        )
        .addCase(fetchBooks.fulfilled, (state, action) => {
            state.loading = false;


            state.searchResults = action.payload;
            state.totalResults = action.payload.length;
        }
        )
        .addCase(fetchBooks.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message;
        }
        )

}});

export default booksSlice.reducer;