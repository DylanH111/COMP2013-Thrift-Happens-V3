import useProducts from "../hooks/useProducts";
import NavBar from "./NavBar";
import ItemsContainer from "./ItemsContainer";

export default function BrowsePage() {
  const { products } = useProducts();

  return (
    <div className="BrowsePage">
      <NavBar />
      <h1>Browse Products</h1>
      <ItemsContainer products={products} mode="public" />
    </div>
  );
}