import React from 'react'

const Spell  = (
    {spell, use  }
) => {
  return (
      
    <div className="character-card">
      {/* <h1>This is a spell component</h1> */}
      <h2>{spell}</h2>
      <p>{use}</p>
    </div>
     
  )
}

export default Spell