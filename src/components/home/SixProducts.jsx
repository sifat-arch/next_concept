// import { getSixProducts } from "@/actions/server/products";

// import React from "react";
// import Card from "../Cards/Card";

// const SixProducts = async () => {
//   const products = await getSixProducts();

//   return (
//     <div className="max-w-7xl mx-auto grid grid-cols-3 gap-4 px-6 py-10">
//       {products.map((product) => {
//         return <Card key={product._id} className="mb-4" product={product} />;
//       })}
//     </div>
//   );
// };

// export default SixProducts;

import { getSixProducts } from "@/actions/server/products";
import React from "react";
import Card from "../Cards/Card";

const SixProducts = async () => {
  const products = await getSixProducts();

  return (
    <div className="max-w-7xl mx-auto grid grid-cols-3 gap-4 px-6 py-10">
      {products.map((product) => {
        // ObjectId কে সাধারণ String এ রূপান্তর করা হচ্ছে
        const serializedProduct = {
          ...product,
          _id: product._id.toString(),
        };

        return (
          <Card
            key={serializedProduct._id}
            className="mb-4"
            product={serializedProduct}
          />
        );
      })}
    </div>
  );
};

export default SixProducts;
