import React, { useState } from 'react'
import { Button } from './ui/button'

export default function Counter() {
  const [liked,setLike] = useState(false)
  function like(){
    setLike(!liked)
  }
  return (
    <div className='h-screen flex justify-center items-center'>
      <Button onClick={like}>{liked ? "like" : "Dislike"}</Button>
    </div>
  )
}
