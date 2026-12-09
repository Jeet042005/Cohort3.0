import ProductCard from "../components/productCard";
import { useProducts } from "../../hook/useProduct";
import { dataTagSymbol } from "@tanstack/react-query";

const Products = () => {
  const {
    data,
    isPending,
    error,
    handleAddToCart,
    handleToggleWishlist,
    productByCategory,
    pendingCategory,
    searchPending,
    searchProduct,
    search,
    cateory,
  } = useProducts();

  if (isPending || pendingCategory || searchPending) {
    return (
      <div className="py-20 text-center text-stone-600">
        Loading products...
      </div>
    );
  }

  if (error)
    return (
      <div className="py-20 text-center text-stone-600">
        Error in Loading Products {error}
      </div>
    );

  const productsData = search
    ? searchProduct
    : cateory
      ? productByCategory
      : data;

  if (search && !searchProduct.length) {
    return (
      <div className="py-20 text-center text-stone-600">
        Items for this search are
        <span className="font-bold text-black"> Not Available</span>
      </div>
    );
  }

  if (cateory && !productByCategory.length) {
    return (
      <div className="py-20 text-center text-stone-600">
        Items for this category are
        <span className="font-bold text-black"> Not Available</span>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-stone-50 px-5 py-10 md:px-10">
      <div className="mx-auto mb-8 max-w-7xl">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-orange-600">
          Explore our collection
        </p>

        <h1 className="text-3xl font-bold text-stone-900 md:text-4xl">
          Discover Products
        </h1>

        <p className="mt-2 text-stone-500">Find something you'll love.</p>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {productsData?.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
          />
        ))}
      </div>
    </section>
  );
};

export default Products;
