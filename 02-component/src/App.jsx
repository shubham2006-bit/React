import React from 'react'
import card from './card';
  
function App() {
  const user = "Shubham";
  const age = 20;
  return (
    <div>
      <h1>Hii this is {user}</h1>
      <h2>And age is {age}</h2>
      <div>
        <h1>{card()}</h1>
      </div>
    </div>
  )
}

export default App