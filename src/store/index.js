import { configureStore } from "@reduxjs/toolkit";
import spellsReducer from "./slice/Spells";
import booksReducer from "./slice/Books";

export const store = configureStore({
  reducer: {
    spells: spellsReducer,
    books: booksReducer,
  },
});