import React from 'react'

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchBooks } from "../store/slice/Books";
import Book from "../components/Book";



const Books = () => {
  const dispatch = useDispatch();
  const { searchResults, loading, error } = useSelector((state) => state.books);

  useEffect(() => {
    dispatch(fetchBooks());
  }, [dispatch]);

  if (loading) return <div>Loading books...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h1>Books</h1>
      <div>
        {searchResults && searchResults.length > 0 ? (
          searchResults.map((book, idx) => (
            <Book key={book.number || idx} {...book} index={idx} />
          ))
        ) : (
          <div>No books found.</div>
        )}
      </div>
    </div>
  );
};

export default Books;
