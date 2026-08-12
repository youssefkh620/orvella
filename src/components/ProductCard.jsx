import { IoBagHandleOutline } from "react-icons/io5";
import { IoIosStar, IoIosHeartEmpty, IoIosHeart } from "react-icons/io";
import { Link } from "react-router-dom";
import { ProductsContext } from "../context/productsContext";
import { useContext } from "react";
export default function ProductCard({ product }) {
  const { addToWishList, wishList, addToCart } = useContext(ProductsContext);
  return (
    <div className="group bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
      {/* Product Image & Badges */}
      <div className="relative aspect-square w-full overflow-hidden bg-gray-50">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 flex-wrap z-10">
          {product.discountPercentage > 0 && (
            <span className="bg-[#FF5500] text-white text-[10px] sm:text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm">
              -{Math.round(product.discountPercentage)}%
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            addToWishList(product);
          }}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-[#FF5500] hover:cursor-pointer hover:text-[#d94800] hover:bg-white transition-colors shadow-sm z-10"
        >
          {wishList.some((item) => item.id === product.id) ? (
            <IoIosHeart className="text-base" />
          ) : (
            <IoIosHeartEmpty className="text-base" />
          )}
        </button>
      </div>

      {/* Product Info */}
      <div className="p-4 sm:p-5 flex flex-col grow justify-between gap-3">
        <div>
          {/* Category */}
          <span className="text-[10px] sm:text-xs font-bold tracking-wider text-[#FF5500] uppercase block mb-1">
            {product.category}
          </span>

          {/* Title */}
          <h1 className="text-sm sm:text-base font-bold text-[#1C1917] line-clamp-2 leading-snug">
            {product.title}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-1 mt-2">
            <div className="flex text-xs gap-0.5">
              {[...Array(5)].map((_, i) => (
                <IoIosStar
                  key={i}
                  className={
                    i < Math.floor(product.rating)
                      ? "text-amber-400"
                      : "text-gray-200"
                  }
                />
              ))}
            </div>

            <span className="text-xs text-gray-400 font-medium ml-1">
              ({product.reviews?.length || 0})
            </span>
          </div>
        </div>

        {/* Price & Cart */}
        <div className="flex items-center justify-between pt-2">
          <div>
            <span className="text-base sm:text-lg font-extrabold text-[#1C1917]">
              ${product.price}
            </span>
          </div>

          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              addToCart(product);
            }}
            className="flex items-center gap-1 bg-[#FF5500] hover:bg-[#e04b00] text-white px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors duration-200 shadow-sm"
          >
            <IoBagHandleOutline className="text-sm" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
}
