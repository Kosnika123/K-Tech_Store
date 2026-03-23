import './ProductCard.css'

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <div className="image-container">
        <img 
          className="p-image" 
          src={product.image} 
          alt={product.name} 
        />
      </div>
      <div className="content">
        <h3 className="title">{product.name}</h3>
        <p className="price">${product.price.toLocaleString()}</p>
        {/* <button className="button">Add to Cart</button> */}
      </div>
    </div>
  );
}

export default ProductCard;
