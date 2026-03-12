import React, { useState } from 'react'
import { Button } from './ui/button'

export default function Counter3() {

  const [count,setCount] = useState(0)

  function Increment(){
    if(count < 10){
      setCount(count +1)
    }
  }

  function Decrement(){
    if(count > 0){
      setCount(count - 1)
    }
  }

  return (
    <div className='h-screen flex flex-col justify-center items-center space-y-4'>
      
      <h1 className='text-3xl font-bold'>
        Counter: {count}
      </h1>

      {/* Buttons Row */}
      <div className='flex space-x-4'>
        <Button onClick={Increment}>Increment</Button>
        <Button onClick={Decrement}>Decrement</Button>
      </div>

    </div>
  )
}