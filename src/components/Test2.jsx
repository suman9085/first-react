import React, { useState } from 'react'
import { Button } from './ui/button'

export default function Test2() {
    const [click,setClick] = useState("lava")
    const [count,setCount] = useState(0)
    function handleClicked(){
      setCount(count + 1)
    }
  return (
    <div className='bg-gray-300 h-screen flex flex-col justify-center items-center space-y-6'>
        <h1 className="text-3xl font-bold">Count:{count === 0 ? click : count}</h1>
        <div className="flex space-y-4">
           <Button onClick={handleClicked}>Increment</Button>
        </div>
        
    </div>
  )
}
