import { supabase } from "../lib/supabase";

export async function addProduct(product) {
  const { data, error } = await supabase
    .from("products")
    .insert([
      {
        productTitle: product.title,
        productDescription: product.description,
        productPrice: product.price,
        productImage: product.image
      }
    ]);

  if (error) {
    console.error(error);
  }

  return data;
}
