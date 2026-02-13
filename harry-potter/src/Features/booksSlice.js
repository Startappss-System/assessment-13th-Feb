import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';


export const fetchBooks =createAsyncThunk('books/fetchBooks' , 
async ()=> {
    const response = await axios.get('https://potterapi-fedeperin.vercel.app/en/books');
    return response.data;  
}
);

const initialState ={
  booksList: [],
  loading: false,       
  error: null,          
  cachedTime: null,     
};

const booksSlice = createSlice({
    name: 'books',
    initialState,
    reducers: {}, //  normal Synchronous actions ke liye we are using it 

   extraReducers: (builder) => { // //  async thunk lifecycle ko handle karne ke liye
     builder
      .addCase(fetchBooks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchBooks.fulfilled, (state, action) => {
        state.loading = false;
        
        state.booksList = action.payload; 
        state.cachedTime = Date.now();    
      })

      .addCase(fetchBooks.rejected, (state, action) => {
       
        state.loading = false;
        state.error = action.error.message;
      });

   },


});

export default booksSlice.reducer;


