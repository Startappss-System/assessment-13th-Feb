import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { API_BASE_URL, ENDPOINTS } from "../../utils/Constent";

import axios from "axios";
export const fetchSpells = createAsyncThunk(
  "spells/fetchSpells",
  async ({ currentPage, items }) => {
    console.log("items", items, "currentPage", currentPage);
    let response = await axios.get(`${API_BASE_URL}/${ENDPOINTS.SPELLS}/?max=${items}&page=${currentPage}`);
    console.log(response.data);
    return response.data;
  },
);



const spellsSlice = createSlice({
  name: "spells",
  initialState: {
    searchResults: [],
     
    loading: false,
    error: null,
    totalResults: 0,
    currentPage: 1,
  },


  
  reducers: {
 
  },
  extraReducers: (builder) => {
    builder
        .addCase(fetchSpells.pending, (state) => {   

            state.loading = true;
            state.error = null;
        }
        )
        .addCase(fetchSpells.fulfilled, (state, action) => {
            state.loading = false;

           
            state.searchResults = action.payload;
            state.totalResults = action.payload.length;
        }
        )
        .addCase(fetchSpells.rejected, (state, action) => {
        
            state.loading = false;
            state.error = action.error.message;
        }
        )

}});

export default spellsSlice.reducer;
