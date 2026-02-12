import { configureStore } from "@reduxjs/toolkit";
import booksReducer from "../features/booksSlice";
import spellsReducer from "../features/spellsSlice";

export const store = configureStore({
  reducer: {
    books: booksReducer,
    spells: spellsReducer,
  },
});
