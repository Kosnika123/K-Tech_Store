// import Navbar from "../../component/Navbar/Navbar";
import Hero from "../../component/Hero/Hero";
import ProductCard from "../../component/ProductCard/ProductCard";
import products from "../../data/products";

function Home() {
  return (
    <>
      <Hero />

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard product={product} key={product.id} />
        ))}
      </div>
    </>
  );
}

export default Home;
