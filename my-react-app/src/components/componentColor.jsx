import React from 'react'
import { useState, useEffect } from 'react'

const ComponentColor = () => {

    const [color, setColor] = useState('black');
    const [counter, setCount] = useState(0);

    useEffect(() => {
        const newColor = `#${Math.floor(Math.random()*16777215).toString(16)}`;
        setColor(newColor);
    }, [counter]);

  return (
      <div className='card' style={{backgroundColor: `${color}` }}>
          <h2>Card color change</h2>
          <p>Change the color! { counter}</p>
          <button id= "changeColor" onClick={() => setCount(counter + 1)}>Change</button>

    </div>
  )
}

export default ComponentColor

