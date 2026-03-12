import React, { useState } from "react";
import { Button } from "./ui/button";

export default function Test4() {
  const data = {
    name: "lava",
    age: "20",
    city: "noida",
    branch: "cse",
  };

  const [step, setStep] = useState(0);

  function handleClicked() {
    setStep(step + 1);
  }

  let text = data.name;

  if (step === 1) {
    text = data.age;
  }

  if (step === 2) {
    text = data.city;
  }
  if (step === 3) {
    text = data.branch;
  }
  return (
    <div className="bg-gray-300 h-screen flex flex-col justify-center items-center space-y-6">
      <h1 className="text-3xl font-bold">{text}</h1>

      <Button onClick={handleClicked}>Clicked</Button>
    </div>
  );
}
