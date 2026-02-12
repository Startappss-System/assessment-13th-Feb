import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../API/api";

export const fetchBooks = createAsyncThunk(
  "books/fetchBooks",
  async () => {
    const response = await API.get("/books");
    return response.data;
  },
  {
    condition: (_, { getState }) => {
      const { books } = getState();
      if (books.data.length > 0) {
        return false;
      }
    },
  }
);

const booksSlice = createSlice({
  name: "books",
  initialState: {
    data: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBooks.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchBooks.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchBooks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default booksSlice.reducer;
