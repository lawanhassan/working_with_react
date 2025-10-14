import React from "react";

const AnimalFilter: React.FC = () => {
  const animals: string[] = ["Cat", "Dog", "Elephant", "Cow", "Eagle"];
  const filtered = animals.filter((animal) => animal.startsWith("E"));

  return (
    <ul className="animal-list">
      {filtered.map((animal) => (
        <li key={animal}>{animal}</li>
      ))}
    </ul>
  );
};

export default AnimalFilter;
