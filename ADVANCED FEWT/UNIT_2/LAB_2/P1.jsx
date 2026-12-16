
import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Counter </h1>
      <h2>{count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button> <br/> <br/> 

      <button onClick={() => setCount(count - 1)}>
        Decrement
      </button> <br/> <br/> 

      <button onClick={() => setCount(0)}>
        Reset
      </button> <br/> <br/> 
    </div>
  );
}

export default Counter;
