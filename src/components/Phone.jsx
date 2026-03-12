import React, { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export default function Phone() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState();
 

  const sendOtp = ()=>{
   
  }
  const verifyOtp = ()=>{
    console.log("verify",otp)
    alert("Verify Successfully")
  }
  return (
    <div className="flex flex-col items-center justify-center h-screen ">
      {step === 1 ? (
        <>
          <Input className={"w-50"}
            type="text"
            placeholder="+91xxxxxxxxxx"
            onChange={(e) => setPhone(e.target.value)}
          />
          <Button className={"mt-5"} onClick={sendOtp}>Send OTP</Button>
          <br />
          <br />
        </>
      ) : (
        <>
          <Input className={"w-50"}
            type="text"
            placeholder="Enter OTP"
            onChange={(e) => setOtp(e.target.value)}
          />
          <Button className={"mt-5"} onClick={verifyOtp}>Verify OTP</Button>
        </>
      )}
    </div>
  );
}
