

import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import React from 'react'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'    
import Character from "../components/Character"
const fetchHouses = async () => {
     const { data } =
    await axios.get("https://potterapi-fedeperin.vercel.app/en/characters") ;
   
    return data }

 function Characters() { const { data, isLoading, error } = useQuery({
     queryKey: ["characters"],
      queryFn: fetchHouses,
       staleTime: 1000*60*2 , // 2 min tak fresh
   gcTime:1000*60*5  , // 5 min tak cache me rahega
}) 

if (isLoading) return <p>Loading...</p> 
if (error) return <p>Error...</p>
 return (
         <div>
         <h1>Characters Page</h1> 
            <ReactQueryDevtools initialIsOpen={false} />   
         {data.map(character => ( <Character key={character.index} {...character} /> ))}
         </div>
   ) }

 export default Characters