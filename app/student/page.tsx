"use client";

import { useState } from "react";
import { db } from "@/lib/firebase";
import { collection, addDoc } from "firebase/firestore";

export default function StudentForm() {
  const [name, setName] = useState("");
  const [skill, setSkill] = useState("");
  const [portfolio, setPortfolio] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    await addDoc(collection(db, "students"), {
      name,
      skill,
      portfolio,
      createdAt: new Date()
    });

    alert("Profile created!");
  };

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold">Student Signup</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-5">
        <input
          placeholder="Name"
          className="border p-2"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Skill"
          className="border p-2"
          onChange={(e) => setSkill(e.target.value)}
        />

        <input
          placeholder="Portfolio Link"
          className="border p-2"
          onChange={(e) => setPortfolio(e.target.value)}
        />

        <button className="bg-black text-white p-2">
          Submit
        </button>
      </form>
    </div>
  );
}