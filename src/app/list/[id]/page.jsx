import { getSingleProduct } from "@/actions/server/products";
import DetailsCard from "@/components/Cards/DetailsCard";
import LatestProducts from "@/components/home/LatestProducts";
import React from "react";

const ProductDetails = async ({ params }) => {
  const { id } = await params;

  const singleProduct = await getSingleProduct(id);

  return (
    <div>
      <DetailsCard product={singleProduct}></DetailsCard>
    </div>
  );
};

export default ProductDetails;
