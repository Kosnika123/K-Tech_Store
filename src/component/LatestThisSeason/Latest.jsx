import { useEffect, useState } from "react";
import { getProducts } from "../../services/productServices";

function Latest() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function loadProducts() {
      const data = await getProducts();
      setProducts(data);
    }

    loadProducts();
  }, []);

  return (
    <div>
      {products.map((product) => (
        <p key={product.id}>{product.productTitle}</p>
      ))}
    </div>
  );
}

export default Latest;
