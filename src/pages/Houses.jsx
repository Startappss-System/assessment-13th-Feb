

import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import React from 'react'
import House from "../components/House"
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'  

const fetchHouses = async () => {

  const { data } = await axios.get("https://potterapi-fedeperin.vercel.app/en/houses")

  return data
}

function Houses() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["houses"],
    queryFn: fetchHouses,
    staleTime: 1000*60*2, // 2 min tak fresh
    gcTime:1000*60*5 , // 5 min tak cache me rahega
  })

  if (isLoading) return <p>Loading...</p>
  if (error) return <p>Error...</p>

  return (
           <div> <h1>Houses Page</h1>
   <ReactQueryDevtools initialIsOpen={false} />  
           {data.map(house => ( 
       
       <House key={house.index} {...house} />

        ))}




   </div> ) } 
 export default Houses 