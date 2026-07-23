"use client";

import { useEffect, useState } from "react";

export default function Component() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/product.json")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  if (products.length === 0) {
    return <p>Displaying products...</p>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>My Clothing Store</h1>

      {products.map((item) => (
        <div
          key={item.id}
          style={{
            border: "1px solid black",
            padding: "15px",
            marginBottom: "10px",
          }}
        >
          <h2>{item.itemName}</h2>

          <p>Price: ${item.discountPrice}</p>

          <p>Stock: {item.stockCount}</p>

          <p>Available: {item.isAvailable ? "Yes" : "No"}</p>

          <p>Sizes: {item.sizeOptions.join(", ")}</p>

          <p>Weight: {item.dimensions.weightKg} kg</p>

          <p>
            Dimensions: {item.dimensions.widthCm} ×{" "}
            {item.dimensions.heightCm} cm
          </p>

          <p>Clearance: {item.clearanceNotes || "None"}</p>
        </div>
      ))}
    </div>
  );
}