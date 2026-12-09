import React from "react";
import { Heart, ShoppingCart, Star } from "lucide-react";

const ProductCard = ({ product, onAddToCart, onToggleWishlist }) => {
  const {
    id,
    title,
    category,
    price,
    discountPercentage,
    rating,
    thumbnail,
    images,
    availabilityStatus,
  } = product;

  const image = thumbnail || images?.[0];

  // Calculate original price before discount
  const originalPrice = discountPercentage
    ? price / (1 - discountPercentage / 100)
    : price;

  return (
    <div className="group overflow-hidden rounded-2xl border border-stone-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-stone-300 hover:shadow-xl">
      <div className="relative flex h-60 items-center justify-center overflow-hidden bg-stone-50 p-5">
        {/* Discount Badge */}
        {discountPercentage > 0 && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-orange-500 px-3 py-1 text-xs font-semibold text-white">
            {Math.round(discountPercentage)}% OFF
          </span>
        )}

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={() => onToggleWishlist?.(product)}
          aria-label={`Add ${title} to wishlist`}
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-stone-600 shadow-sm transition hover:bg-rose-50 hover:text-rose-500"
        >
          <Heart size={18} />
        </button>

        {/* Image */}
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
        />

        {/* Out of Stock Overlay */}
        {availabilityStatus !== "In Stock" && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/70">
            <span className="rounded-full bg-stone-800 px-4 py-2 text-sm font-medium text-white">
              {availabilityStatus || "Unavailable"}
            </span>
          </div>
        )}
      </div>

      {/* Product Details */}
      <div className="p-4">
        {/* Category */}
        <p className="mb-2 text-xs font-medium uppercase tracking-widest text-stone-500">
          {category}
        </p>

        {/* Product Name */}
        <h3
          title={title}
          className="mb-2 truncate text-base font-semibold text-stone-900"
        >
          {title}
        </h3>

        {/* Rating */}
        <div className="mb-3 flex items-center gap-1.5">
          <Star size={16} fill="currentColor" className="text-amber-400" />

          <span className="text-sm font-medium text-stone-700">
            {rating?.toFixed(1) ?? "N/A"}
          </span>

          <span className="text-xs text-stone-400">
            ({product.reviews?.length ?? 0} reviews)
          </span>
        </div>

        {/* Price */}
        <div className="mb-4 flex items-center gap-2">
          <span className="text-xl font-bold text-stone-900">
            ${price?.toFixed(2)}
          </span>

          {discountPercentage > 0 && (
            <span className="text-sm text-stone-400 line-through">
              ${originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* Add to Cart */}
        <button
          type="button"
          disabled={availabilityStatus !== "In Stock"}
          onClick={() => onAddToCart?.(product)}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-stone-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-stone-300"
        >
          <ShoppingCart size={17} />

          {availabilityStatus === "In Stock" ? "Add to Cart" : "Unavailable"}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
