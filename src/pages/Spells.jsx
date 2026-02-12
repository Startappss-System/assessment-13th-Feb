import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchSpells } from "../features/spellsSlice";

export default function Spells() {
  const dispatch = useDispatch();
  const { data, loading } = useSelector((state) => state.spells);
  const [page, setPage] = useState(1);

  useEffect(() => {
    dispatch(fetchSpells());
  }, [dispatch]);

  const start = (page - 1) * 8;
  const paginatedData = data.slice(start, start + 8);

  return (
    <div>
        <br/>
      <h1>Spells</h1>
<br/>
      {loading && <p className="loading">Loading...</p>}

      {paginatedData.map((spell) => (
  <div className="cards" key={spell.index}>
    <h3>{spell.spell}</h3>
    <p>{spell.use}</p>
  </div>
))}

<p className="page-info">
  Page {page} of {Math.ceil(data.length / 8)}
</p>

<div className="pagination-buttons">
  <button disabled={page === 1} onClick={() => setPage(page - 1)}>
    Prev
  </button>

  <button
    disabled={start + 8 >= data.length}
    onClick={() => setPage(page + 1)}
  >
    Next
  </button>
</div>

    </div>
  );
}
