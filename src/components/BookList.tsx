import React from "react";

const BookList: React.FC = () => {
  const books = ["React Basics", "Learning TypeScript", "Advanced JavaScript"];

  return (
    <ol className="book-list">
      {books.map((book, index) => (
        <li key={index}>{book}</li>
      ))}
    </ol>
  );
};

export default BookList;