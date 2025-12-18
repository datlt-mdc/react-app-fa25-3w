import React from "react";

export const ProductCard = ({ product, color }) => {
  const productItem = {
    id: 1,
    name: "MacBook Air M1",
    brand: "Apple",
    price: 18000000,
    color: "Silver",
  };

  const cardStyling = {
    border: "1px solid red",
    borderRadius: "8px",
    padding: "16px",
    margin: "16px",
  };
  
  console.log(product)
  
  return (
    <div style={cardStyling}>
      <h3>{product.name}</h3>
      <p>Brand {product.brand}</p>
      <p>Color {product.color}</p>
      <p>{product.price} VND</p>
      {product.price < 30000000 ? (
        <span style={{ color: "green" }}>In Stock</span>
      ) : (
        <span style={{ color: "red" }}>Out of Stock</span>
      )}
    </div>
  );
};
