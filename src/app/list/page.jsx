import { getAllProducts } from "@/actions/server/products";
import Card from "@/components/Cards/Card";

import React from "react";

const List = async () => {
  const allProducts = await getAllProducts();

  return (
    <div className="max-w-7xl mx-auto grid grid-cols-2  md:grid-cols-4 gap-5 my-7">
      {allProducts.map((product) => (
        <Card key={product._id} product={product} />
      ))}
    </div>
  );
};

export default List;
