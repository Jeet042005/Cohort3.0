import { ShoppingCart, Star, Heart } from "lucide-react";

const ProductCard = ({ product }) => {
  const discountedPrice =
    product.price - (product.price * product.discountPercentage) / 100;

  return (
    <div className="group w-full max-w-sm overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Product Image */}
      <div className="relative flex h-64 items-center justify-center overflow-hidden bg-gray-50 p-5">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
        />

        {/* Discount Badge */}
        <span className="absolute left-4 top-4 rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white">
          -{Math.round(product.discountPercentage)}% OFF
        </span>

        {/* Wishlist Button */}
        <button
          type="button"
          aria-label="Add to wishlist"
          className="absolute right-4 top-4 rounded-full bg-white p-2 text-gray-600 shadow-sm transition hover:text-red-500"
        >
          <Heart size={19} />
        </button>

        {/* Stock Status */}
        <span className="absolute bottom-4 left-4 rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
          {product.availabilityStatus}
        </span>
      </div>

      {/* Product Details */}
      <div className="p-5">
        <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-orange-600">
          {product.brand}
        </p>

        <h2 className="mb-2 line-clamp-1 text-lg font-bold text-gray-900">
          {product.title}
        </h2>

        <p className="mb-3 line-clamp-2 min-h-10 text-sm leading-5 text-gray-500">
          {product.description}
        </p>

        {/* Rating */}
        <div className="mb-4 flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-md bg-yellow-50 px-2 py-1">
            <Star size={15} className="fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-semibold text-gray-800">
              {product.rating}
            </span>
          </div>

          <span className="text-xs text-gray-500">
            ({product.reviews.length} reviews)
          </span>
        </div>

        {/* Price */}
        <div className="mb-4 flex items-center gap-2">
          <span className="text-2xl font-bold text-gray-900">
            ${discountedPrice.toFixed(2)}
          </span>

          <span className="text-sm text-gray-400 line-through">
            ${product.price.toFixed(2)}
          </span>
        </div>

        {/* Add to Cart */}
        <button
          type="button"
          onClick={() => console.log("Add to cart:", product.id)}
          disabled={product.stock === 0}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gray-900 px-4 py-3 font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-gray-400"
        >
          <ShoppingCart size={18} />
          {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
