import React from "react";

interface Student {
  id: number;
  name: string;
  grade: string;
}

const StudentGroups: React.FC = () => {
  const students: Student[] = [
    { id: 1, name: "Alice", grade: "A" },
    { id: 2, name: "Bob", grade: "B" },
    { id: 3, name: "Charlie", grade: "A" },
    { id: 4, name: "David", grade: "C" },
  ];

  const grouped = students.reduce<Record<string, Student[]>>((acc, student) => {
    if (!acc[student.grade]) acc[student.grade] = [];
    acc[student.grade].push(student);
    return acc;
  }, {});

  // Emoji mapping by grade
  const gradeEmojis: Record<string, string> = {
    A: "🏅",
    B: "🎯",
    C: "📘",
    D: "⚠️",
    F: "💀",
  };

  return (
    <div>
      {Object.entries(grouped).map(([grade, group]) => (
        <div key={grade}>
          <h4>
            Grade {grade} {gradeEmojis[grade] || ""}
          </h4>
          <ul className={`grade-${grade}`}>
            {group.map((student) => (
              <li key={student.id}>{student.name}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default StudentGroups;