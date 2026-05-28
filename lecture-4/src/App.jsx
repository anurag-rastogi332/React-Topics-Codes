import React from 'react'

const App = () => {
  const products = [
    {
      id: 1,
      name: "Laptop",
      inStock: true,
    },
    {
      id: 2,
      name: "Phone",
      inStock: false,
    },
  ];
  const availableProducts =
    products.filter((product) => {
      return product.inStock;
    });

  return (
    <div>
      {
        availableProducts.map((product) => {
          return (
            <h1 key={product.id}>
              {product.name}
            </h1>
          );
        })
      }
    </div>
  )
}

export default App