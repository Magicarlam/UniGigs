"use client";

import { useState } from "react";
import { db } from "@/lib/firebase";
import { collection, addDoc } from "firebase/firestore";

export default function BusinessForm() {
  const [request, setRequest] = useState("");
  const [budget, setBudget] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    await addDoc(collection(db, "requests"), {
      request,
      budget,
      createdAt: new Date()
    });

    alert("Request submitted!");
  };

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold">Business Request</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-5">
        <input
          placeholder="What do you need?"
          className="border p-2"
          onChange={(e) => setRequest(e.target.value)}
        />

        <input
          placeholder="Budget"
          className="border p-2"
          onChange={(e) => setBudget(e.target.value)}
        />

        <button className="bg-black text-white p-2">
          Submit
        </button>
      </form>
    </div>
  );
}