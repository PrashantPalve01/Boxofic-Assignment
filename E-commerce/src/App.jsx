import { useEffect, useState } from "react";
import Header from "./components/Header";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [categories, setCategories] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [byPrice, setByPrice] = useState(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const category = localStorage.getItem("Category") || "All";
    setSelectedCategory(category);

    fetchProducts();
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(`https://fakestoreapi.com/products`);
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.log(`Something went wrong to fetch products ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await fetch(
        `https://fakestoreapi.com/products/categories`
      );

      const data = await response.json();

      setCategories(data);
    } catch (error) {
      console.log(`Failed to fecth categories ${error.message}`);
    }
  };

  const filteredProducts = products.filter((product) => {
    if (selectedCategory == "All") return product;

    return product.category == selectedCategory;
  });

  const sortedProducts = filteredProducts.sort((a, b) => {
    if (byPrice) {
      return byPrice == "pricehl" ? b.price - a.price : a.price - b.price;
    }
  });

  const finalProducts = sortedProducts.filter((product) =>
    product.title.toLowerCase().includes(query.toLowerCase())
  );

  console.log(finalProducts);

  const changeCategory = (e) => {
    const { value } = e.target;
    setSelectedCategory(value);
    localStorage.setItem("Category", value);
  };

  if (isLoading) return <h1>Loading...</h1>;

  return (
    <>
      <header>
        <Header />
      </header>
      <div>
        <div className="container">
          <div className="sorting-section">
            <div>
              <label htmlFor="">Filter By Category</label>
              <select name="" id="" onChange={changeCategory}>
                <option value="All">All</option>

                {categories &&
                  categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
              </select>
            </div>

            <div>
              <label htmlFor="">Sort by Price</label>
              <select
                name=""
                id=""
                onChange={(e) => {
                  setByPrice(e.target.value);
                }}
              >
                <option value="">Select by price</option>
                <option value="pricehl">High to Low</option>
                <option value="pricelh">Low to High</option>
              </select>
            </div>

            <div>
              <label htmlFor="">Search Product By Title</label>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter product name..."
              />
            </div>
          </div>
          <div className="product-section">
            <div className="row">
              {finalProducts.map((product) => (
                <div className="card" key={product.id}>
                  <div className="card-header">
                    <img src={product.image} alt={product.title} />
                  </div>
                  <div className="card-body">
                    <h1>{product.title}</h1>
                    <h2>Price : {product.price}</h2>
                    <h4>Category : {product.category} </h4>
                    <h5>
                      Rating : {product.rating.rate} Count :{" "}
                      {product.rating.count}
                    </h5>
                    <div>
                      <button>View Details</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
