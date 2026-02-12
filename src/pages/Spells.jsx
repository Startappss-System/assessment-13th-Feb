import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchSpells } from "../store/slice/Spells";
import { useState } from "react";
import Spell from "../components/Spell";
import "./Spells.css";
const Spells = () => {
  const dispatch = useDispatch();
  const { searchResults, loading, error } = useSelector((state) => state.spells || {});
  const [currentPage, setCurrentPage] = useState(1);
  const [items, setItems]= useState(10);
  const [data, setData] = useState("");
  

  useEffect(() => {
    console.log("curge", currentPage, "items", items);
    dispatch(fetchSpells({ currentPage, items }));
  }, [dispatch, currentPage, items]);

  function handleFind() { setItems(data); }


  if (loading) return <div className="spells-loading">Loading spells...</div>;
  if (error) return <div className="spells-error">Error: {error}</div>;

  return (
    <div className="spells-container">
      <h1 className="spells-title">Spells</h1>
      <div className="spells-list">
        {searchResults && searchResults.length > 0 ? (
          searchResults.map((spell, idx) => (
            <Spell key={spell.id || idx} {...spell} />
          ))
        ) : (
          <div className="spells-empty">No spells found.</div>
        )}
      </div>



       <button onClick={() => setCurrentPage(currentPage - 1) } disabled={currentPage === 1}>Previous Page</button>
             <h3>{currentPage}</h3>
       <button onClick={() => setCurrentPage(currentPage + 1)}>Next Page</button>
            <div>
                 <input type="number"  placeholder="Items per page"  onChange={e => setData(e.target.value)} />
             <button onClick={handleFind}>Find</button>
        
            </div>
    </div>
  );
};
export default Spells