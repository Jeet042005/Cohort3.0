import axios from "axios";
import { useEffect, useState } from "react";
import ProductCard from "./components/productCard";

const App = () => {
  const [products, setProducts] = useState(null);
  const [page, setPage] = useState(1);

  const limit = 10;

  const fetchProducts = async (page) => {
    let skip = (page - 1) * limit;

    let res = await axios.get(
      `https://dummyjson.com/products?limit=${limit}&skip=${skip}`,
    );
    return res.data;
  };

  useEffect(() => {
    const loadingProducts = async () => {
      try {
        let res = await fetchProducts(page);
        setProducts(res);
      } catch (error) {
        console.log(error);
      }
    };

    loadingProducts();
  }, [page]);

  const totalProducts = Math.ceil(products?.total / limit);
  console.log(totalProducts);

  return (
    <main className="min-h-screen bg-gray-100 px-6 py-10">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-8 text-3xl font-bold text-gray-900">Our Products</h1>
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products?.products.map((product) => {
              return <ProductCard key={product.id} product={product} />;
            })}
          </div>

          <div className="flex gap-4 justify-center items-center">
            <button
              disabled={page === 1}
              onClick={() => {
                setPage(page - 1);
              }}
              className="px-5 py-2 bg-blue-600 text-white rounded-xl"
            >
              Previous
            </button>

            <p>
              {page} of {totalProducts}
            </p>

            <button
              disabled={page === totalProducts}
              onClick={() => {
                setPage(page + 1);
              }}
              className="px-5 py-2 bg-blue-600 text-white rounded-xl"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default App;
