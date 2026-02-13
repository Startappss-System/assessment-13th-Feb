import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";


export const fetchSpells = createAsyncThunk(
  "spells/fetchSpells",
  async (pageNumber) => {
    const response = await axios.get(
      `https://potterapi-fedeperin.vercel.app/en/spells?page=${pageNumber}`
    );

    return {
      spells: response.data,
      page: pageNumber,
    };
  }
);

const initialState = {
  spellsList: [],
  loading: false,
  error: null,
  currentPage: 1,
  cachedPages: {},
};

const spellsSlice = createSlice({
  name: "spells",
  initialState,

  reducers: {
    setCurrentPage: (state, action) => {
      const page = action.payload;
      state.currentPage = page;

  
      if (state.cachedPages[page]) {
        state.spellsList = state.cachedPages[page];
      }
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchSpells.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchSpells.fulfilled, (state, action) => {
        state.loading = false;
        state.spellsList = action.payload.spells;
        state.currentPage = action.payload.page;

  
        state.cachedPages[action.payload.page] = action.payload.spells;
      })

      .addCase(fetchSpells.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setCurrentPage } = spellsSlice.actions;

export default spellsSlice.reducer;
