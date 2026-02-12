import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../API/api";

export const fetchSpells = createAsyncThunk(
  "spells/fetchSpells",
  async () => {
    const response = await API.get("/spells");
    return response.data;
  }
);

const spellsSlice = createSlice({
  name: "spells",
  initialState: {
    data: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSpells.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchSpells.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchSpells.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default spellsSlice.reducer;
