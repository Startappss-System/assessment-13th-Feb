import { useQuery } from "@tanstack/react-query";
import API from "../API/api";

export default function Characters() {
  const { data, isLoading } = useQuery({
    queryKey: ["characters"],
    queryFn: async () => {
      const res = await API.get("/characters");
      return res.data;
    },
    staleTime: 5000,
    cacheTime: 10000,
  });

  if (isLoading) return <p className="loading">Loading...</p>;

  return (
    <div className="container">
      <h1>Characters</h1>
      {data.map((char) => (
        <div  className="cards" key={char.index}>
            <img  className="book-img"src={char.image} alt={char.fullName} />
          <h3>{char.fullName}</h3>
          <p>{char.house}</p>
        </div>
      ))}
    </div>
  );
}
