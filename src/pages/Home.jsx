import Navbar from "../components/Navbar/Navbar";
import SearchBar from "../components/SearchBar/SearchBar";
import useFetch from "../hooks/useFetch";
import ProductCard from "../components/ProductCard/ProductCard";
import Footer from "../components/Footer/Footer";
import "./Home.css";
import { useState } from "react";
import { useContext } from "react";
import { CartContext } from "../CartProvider";
function Home() {
  const { cart, setCart } = useContext(CartContext);
  const { product, loading, error } = useFetch(
    "https://dummyjson.com/products",
  );

  const [search, setSearch] = useState("");

  const addToCard = (product) => {
    setCart((prev) => [...prev, product]);
  };

  const filteredProducts =
    product?.products?.filter((item) =>
      item.title.toLowerCase().includes(search.toLowerCase()),
    ) || [];

  return (
    <div>
      <Navbar cartCount={cart.length} />

      <SearchBar search={search} setSearch={setSearch} />

      {loading ? (
        <h2>⏳ Loading products...</h2>
      ) : error ? (
        <h2>{error}</h2>
      ) : (
        <div className="product-grid">
          {filteredProducts.map((item) => (
            <ProductCard key={item.id} product={item} addToCart={addToCard} />
          ))}
        </div>
      )}

      <Footer />
    </div>
  );
}

export default Home;
