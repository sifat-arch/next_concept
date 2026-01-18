"use server";

import { ObjectId } from "mongodb";
import { cookies } from "next/headers";

const { dbConnect } = require("@/lib/dbConnect");

export const getSixProducts = async () => {
  const products = await dbConnect("products").find().limit(6).toArray();

  return products;
};

export const getSingleProduct = async (id) => {
  const query = { _id: new ObjectId(id) };

  const singleProduct = await dbConnect("products").findOne(query);

  return singleProduct;
};

export const getAllProducts = async () => {
  const products = await dbConnect("products").find().toArray();

  return products;
};

export const handleLogout = async () => {
  const cookieStore = await cookies();
  cookieStore.delete("isLoggedIn");
};

export async function addProduct(formData) {
  const productData = {
    id: Number(formData.get("id")),
    name: formData.get("name"),
    category: formData.get("category"),
    price: Number(formData.get("price")),
    currency: "BDT",
    stock_quantity: Number(formData.get("stock_quantity")),
    description: formData.get("description"),
    image: formData.get("image"),
    tags: formData
      .get("tags")
      .split(",")
      .map((tag) => tag.trim()),
  };

  console.log("Saving Product:", productData);

  const result = await dbConnect("products").insertOne(productData);

  return { success: true, result };
}
