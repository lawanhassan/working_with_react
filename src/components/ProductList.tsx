import React from "react";

interface Product {
  id: number;
  name: string;
  price: number;
}

const ProductList: React.FC = () => {
  const products: Product[] = [
    { id: 1, name: "Laptop", price: 1200 },
    { id: 2, name: "Headphones", price: 200 },
    { id: 3, name: "Mouse", price: 50 },
  ];

  return (
    <ul className="product-list">
      {products.map((product) => (
        <li
          key={product.id}
          className={product.price > 500 ? "expensive" : "affordable"}
        >
          {product.name} - ${product.price}
        </li>
      ))}
    </ul>
  );
};

export default ProductList;
