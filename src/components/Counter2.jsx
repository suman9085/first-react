import React, { useState } from 'react'
import { Button } from './ui/button'
import { Input } from './ui/input'

export default function Counter2() {

  const [count, setCount] = useState(10)
  const [inputValue, setInputValue] = useState(0)

  function increment(){
    setCount(count + 1)
  }

  function decrement(){
    setCount(count - 1)
  }

  function handleInput(e){
    const value = Number(e.target.value)
    setInputValue(value)
  }

  function reset(){
    setCount(inputValue)   // 👈 yahi main logic hai
  }

  return (
    <div className='bg-gray-300 h-screen flex flex-col justify-center items-center space-y-6'> 
      
      <h1 className="text-3xl font-bold">Counter: {count}</h1>

      <div className="flex space-x-4">
        <Button className="bg-green-700" onClick={increment}>Increment</Button>
        <Button className="bg-green-700" onClick={decrement}>Decrement</Button>
      </div>

      <div className="flex items-center space-x-4">
        <Input 
          type="number"
          value={count}
          onChange={handleInput}
          className="w-48"
        />
        <Button className="bg-blue-900" onClick={reset}>Set Initial Count</Button> 
      </div>

    </div>
  )
}