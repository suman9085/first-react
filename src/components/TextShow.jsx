import React, { useState } from 'react'
import { Button } from './ui/button'

export default function TextShow() {

  const [text, setText] = useState(false)

  function handleText(){
    setText(!text)
  }

  return (
    <div className='h-screen flex justify-center items-center'>
      <Button onClick={handleText}>
        {text ? "Hide Text" : "Show Text"}
      </Button>

      {text && <h2>Hello Suman 🔥</h2>}
    </div>
  )
}