import React from "react";
import { useLocation } from "react-router-dom";

export default function Display() {
  const location = useLocation();
  // Access the passed data from the state
  const { formData } = location.state || {};

  return (
    <div className="bg-gray-300 text-center h-screen"> 
      <h2 className="font-bold">Form Submitted</h2>
      <p>
        <strong>Name:</strong> {formData.name}
      </p>
      <p>
        <strong>Email:</strong> {formData.email}
      </p>
      <p>
        <strong>Phone:</strong> {formData.phone}
      </p>
      <p>
        <strong>Address:</strong> {formData.address}
      </p>
    </div>
  );
}
