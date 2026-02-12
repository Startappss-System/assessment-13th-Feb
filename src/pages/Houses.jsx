import { useQuery, useQueryClient } from "@tanstack/react-query";
import API from "../API/api";

export default function Houses() {
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["houses"],
    queryFn: async () => {
      const res = await API.get("/houses");
      return res.data;
    },
    staleTime: 5000,
  });

  if (isLoading) return <p className="loading">Loading...</p>;

  return (
    <div className="containers">
      <h1>Houses</h1>

      <button onClick={() => queryClient.invalidateQueries(["houses"])}>
        Refresh Houses
      </button>

      {data.map((house) => (
        <div className="cards" key={house.index}>
          <h3>{house.house}</h3>
          <p>{house.founder}</p>
          <p>{house.animal}</p>
          <p>{house.emoji}</p>
        </div>
      ))}
    </div>
  );
}
