import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchBooks } from "../features/booksSlice";

export default function Books() {
  const dispatch = useDispatch();
  const { data, loading } = useSelector((state) => state.books);

  useEffect(() => {
    dispatch(fetchBooks());
  }, [dispatch]);

  return (
    <div className="container">
      <h1>Books</h1>
      {loading && <p className="loading">Loading...</p>}
      {data.map((book) => (
        <div className="card" key={book.number}>
            <img className="book-img"src={book.cover} alt={book.title} />
          <h3>{book.title}</h3>
          <p>{book.description}</p>
         {/* { console.log(book)} */}
        </div>
      ))}
    </div>
  );
}
