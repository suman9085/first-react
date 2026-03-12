import React, { useState } from "react";
import { Button } from "./ui/button";

export default function Test3() {
  const items = ["lava", "printer", "mouse", "computer"];
  const [click, setClick] = useState(0);

  function handleClicked() {
    if (click < items.length - 1) {
      setClick(click + 1);
    }
  }

  return (
    <div className="bg-gray-300 h-screen flex flex-col justify-center items-center space-y-6">
      
      <h1 className="text-3xl font-bold">
        {items[click]}
      </h1>

      <Button onClick={handleClicked}>Clicked</Button>

    </div>
  );
}