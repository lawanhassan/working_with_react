import React from "react";

interface MenuCategory {
  category: string;
  items: string[];
}

const MenuCategories: React.FC = () => {
  const menu: MenuCategory[] = [
    { category: "Fruits", items: ["Apple", "Banana", "Orange"] },
    { category: "Vegetables", items: ["Carrot", "Spinach"] },
  ];

  return (
    <div>
      {menu.map((section) => (
        <div key={section.category}>
          <h3>{section.category}</h3>
          <ul>
            {section.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default MenuCategories;
