import React, { useEffect, useState } from 'react'
import Greetings from './Greetings';

export default function App() {
  // let name = "Parvathy";
  const[name, setName] = useState("Parvathy");
  const[color, setColor] = useState("red");
  const[count, setCount] = useState(0);

  useEffect(() => {
    setTimeout(() => {
      setCount((count) => count + 1);
    }, 1000);
  });
  return (
    <div>
      <Greetings name = {name}/>
      <button onClick={() => setName("Sajeev")}>Change Name</button>
      <h2>My fav color is {color}</h2>
      <button onClick={() => setColor("blue")}>Reveal</button>
      <h2>The count is {count}</h2>
      <button onClick={() => setCount(count + 1)}>{count}</button>
      <h2>The time start now {count}</h2>
    </div>
  );
}
