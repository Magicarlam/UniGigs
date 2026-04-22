"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";

export default function Browse() {
  type Student = {
    id: string;
    name: string;
    skill: string;
    portfolio: string;
  };

  const [students, setStudents] = useState<Student[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const querySnapshot = await getDocs(collection(db, "students"));
      const data: Student[] = [];

      querySnapshot.forEach((doc) => {
        data.push({ id: doc.id, ...doc.data() } as Student);
      });

      setStudents(data);
    };

    fetchData();
  }, []);

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold">Browse Talent</h1>

      <div className="mt-5 grid gap-4">
        {students.map((student) => (
          <div key={student.id} className="border p-4">
            <h2 className="font-bold">{student.name}</h2>
            <p>{student.skill}</p>
            <a href={student.portfolio} className="text-blue-500">
              Portfolio
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}