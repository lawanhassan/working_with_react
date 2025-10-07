import React from "react";

const ShoppingList: React.FC = () => {
  const shoppingList: string[] = ["Milk", "Bread", "Eggs", "Cheese", "Butter"];

  return (
    <ul>
      {shoppingList.map((item) => (
        <li
          key={item}
          style={{ textDecoration: item === "Eggs" ? "line-through" : "none" }}
        >
          {item}
        </li>
      ))}
    </ul>
  );
};

export default ShoppingList;
