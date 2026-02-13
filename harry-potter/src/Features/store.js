
import { configureStore } from '@reduxjs/toolkit';
import booksReducer from './booksSlice';
import spellsReducer from './spellsSlice';

const store = configureStore({
  reducer: {
    
    books: booksReducer,
    spells: spellsReducer,
  },
});


export default store;