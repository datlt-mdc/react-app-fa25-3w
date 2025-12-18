
import React from 'react'
import { ProductCard } from './ProductCard'

const ProductList = () => {

  const productList = [
    {
      id: 1,
      name: "MacBook Air M1",
      brand: "Apple",
      price: 18000000,
      color: "Silver",
    },
    {
      id: 2,
      name: "Asus ROG Strix",
      brand: "Asus",
      price: 25000000,
      color: "Black",
    },
    {
      id: 3,
      name: "Dell XPS 13",
      brand: "Dell",
      price: 30000000,
      color: "White",
    },
    {
      id: 4,
      name: "MacBook Pro M2",
      brand: "Apple",
      price: 32000000,
      color: "Space Gray",
    },
  ];

  const productItem = {
    id: 1,
    name: "MacBook Air M4",
    brand: "Apple",
    price: 25000000,
    color: "Silver",
  };
  return (
    <div>
      <h2>Product List</h2>

      <ProductCard 
        product={productItem} 
        color="blue"  
      />
      {
        productList.map((product) => (
          <ProductCard 
            key={product.id}  
            product={product}
          />
        ))
      }
    </div>
  )
}

export default ProductList