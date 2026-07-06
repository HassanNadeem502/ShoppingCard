import "./ProductCard.css";
function ProductCard({ product, addToCart }) {
  return (
    <div className="card">
      <img src={product.thumbnail} alt={product.title} />

      <div className="content">
        <h2>{product.title}</h2>
        <p className="desc">{product.description}</p>

        <p className="category">Category: {product.category}</p>

        <div className="bottom">
          <span className="price">${product.price}</span>
          <span className="rating">⭐ {product.rating}</span>
        </div>

        <p className="stock">
          Stock: {product.stock > 0 ? "Available" : "Out of stock"}
        </p>
        <button className="add-to-cart-btn" onClick={() => addToCart(product)}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
