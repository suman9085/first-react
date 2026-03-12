import React, { useState } from 'react'
import { Button } from './ui/button'

export default function Hide() {
    const [off,setOff] = useState(false)
    function handleoff(){
        setOff(!off)
    }
  return (
    <div className='h-screen flex justify-center items-center'>
        <Button onClick={handleoff}>{off ? "on" :"off"}</Button>
    </div>
  )
}
