import React from 'react'
import data from 'api/data';

let total=data.reduce(curr,prev)=>{
    curr+=prev;
}
const card = () => {
  return (
    <div>
      <h3>total</h3>
    <h3>{total}</h3>
    </div>
  )
}

export default card;
