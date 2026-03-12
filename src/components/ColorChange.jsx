import React, { useState } from 'react'
import { Button } from './ui/button'

export default function ColorChange() {
    const [color,setColor] = useState("bg-white")
    function handleClicked(){
       setColor(color === "bg-white" ? "bg-blue-500" : "bg-white")
    }
  return (
    <div className={'h-screen flex justify-center items-center ${color}'}>
        <Button onClick={handleClicked}>Change color</Button>
    </div>
  )
}
