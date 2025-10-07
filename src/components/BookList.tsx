import React from "react";

const BookList: React.FC = () => {
  const books: string[] = ["React Basics", "Learning TypeScript", "Advanced JavaScript"];

  return (
    <ol>
      {books.map((book) => (
        <li key={book}>{book}</li>
      ))}
    </ol>
  );
};

export default BookList;
