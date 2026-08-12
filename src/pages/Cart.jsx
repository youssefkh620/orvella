import { IoTrashOutline, IoHeartOutline } from "react-icons/io5";
import { useContext, useState } from "react";
import { ProductsContext } from "../context/productsContext";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cart } = useContext(ProductsContext);

  return (
    <div className="min-h-screen bg-[#FFFDF5] px-6 py-10 md:px-16 lg:px-24">
      {/* Header Container */}
      <div className="mb-8">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs font-medium text-gray-400 mb-4">
          <Link to={"/"} className="hover:text-gray-600 transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link className="text-gray-700 pointer-events-none">Cart</Link>
        </div>

        {/* Title & Items Counter */}
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#1C1917] flex items-center gap-3">
          Shopping Cart
          <span className="text-lg md:text-2xl font-normal text-gray-400">
            ({cart.length} items)
          </span>
        </h1>
      </div>

      {/* Cart Items List */}
      <div className="flex flex-col gap-4 mb-6">
        {cart.map((product) => (
          <CartItemCard key={product.id} product={product} />
        ))}
      </div>

      {/* Continue Shopping Link */}
      <div className="mb-8">
        <Link
          to={"/shop"}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-gray-600 hover:text-black transition-colors"
        >
          <span>&larr;</span>
          <span>Continue Shopping</span>
        </Link>
      </div>

      {/* Order Summary Section */}
      <OrderSummary />
    </div>
  );
}

function CartItemCard({ product }) {
  const [count, setCount] = useState(1);

  return (
    <div className="bg-white rounded-3xl p-4 sm:p-5 border border-gray-100 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 w-full">
      {/* Left Group: Image & Details */}
      <div className="flex items-center gap-4 w-full sm:w-auto">
        {/* Product Image */}
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-gray-50 shrink-0">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Info & Quantity Controls */}
        <div className="flex flex-col justify-between gap-2">
          <div>
            <h3 className="text-sm sm:text-base font-bold text-[#1C1917] leading-snug">
              {product.title}
            </h3>
            <span className="text-xs sm:text-sm font-semibold text-[#FF5500] block mt-1">
              {product.category}
            </span>
          </div>

          {/* Quantity Selector */}
          <div className="inline-flex items-center gap-3 bg-white border border-gray-200 rounded-full px-3 py-1.5 w-fit shadow-2xs">
            <button
              type="button"
              onClick={() => {
                count > 1 ? setCount(count - 1) : setCount(count);
              }}
              className="text-gray-500 hover:text-black font-semibold text-sm transition-colors"
            >
              −
            </button>
            <span className="text-xs sm:text-sm font-bold text-[#1C1917] min-w-3 text-center">
              {count}
            </span>
            <button
              type="button"
              onClick={() => setCount(count + 1)}
              className="text-gray-500 hover:text-black font-semibold text-sm transition-colors"
            >
              +
            </button>
          </div>
        </div>
      </div>

      {/* Right Group: Action Buttons & Price */}
      <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-gray-100 gap-4">
        {/* Delete Button */}
        <button
          type="button"
          className="text-gray-400 hover:text-red-500 transition-colors p-1"
        >
          <IoTrashOutline className="text-lg" />
        </button>

        {/* Wishlist & Price */}
        <div className="flex items-center gap-3 sm:gap-4">
          <span className="text-base sm:text-lg font-extrabold text-[#1C1917]">
            ${product.price}
          </span>
        </div>
      </div>
    </div>
  );
}

function OrderSummary() {
  const { cart } = useContext(ProductsContext);

  const Subtotal = cart.reduce((total, product) => {
    return total + product.price;
  }, 0);

  const shipping = 0; // Set to 0 for "Free" status display

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-2xs w-full flex flex-col gap-6">
      {/* Title */}
      <h2 className="text-base sm:text-lg font-bold text-[#1C1917]">
        Order Summary
      </h2>

      {/* Itemized Calculation */}
      <div className="flex flex-col gap-3 text-xs sm:text-sm">
        {/* Subtotal */}
        <div className="flex items-center justify-between text-gray-500 font-normal">
          <span>Subtotal ({cart.length} items)</span>
          <span className="text-[#1C1917] font-semibold">${Subtotal}</span>
        </div>

        {/* Shipping */}
        <div className="flex items-center justify-between text-gray-500 font-normal">
          <span>Shipping</span>
          <span className="text-emerald-600 font-semibold">
            {shipping === 0 ? "Free" : `$${shipping}`}
          </span>
        </div>
      </div>

      {/* Total Section Divider */}
      <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
        <span className="text-base sm:text-lg font-bold text-[#1C1917]">
          Total
        </span>
        <span className="text-lg sm:text-xl font-extrabold text-[#1C1917]">
          ${Subtotal + shipping}
        </span>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-3 pt-2">
        <button
          type="button"
          className="w-full bg-[#FF5500] hover:bg-[#e04b00] text-white py-3.5 rounded-2xl text-xs sm:text-sm font-semibold transition-colors duration-200 shadow-2xs text-center"
        >
          Proceed to Checkout
        </button>

        <button
          type="button"
          className="w-full bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 py-3.5 rounded-2xl text-xs sm:text-sm font-semibold transition-colors duration-200 text-center"
        >
          Continue Shopping
        </button>
      </div>

      {/* Payment Badges */}
      <div className="flex items-center justify-center gap-2 pt-2">
        <span className="bg-gray-100 text-gray-500 text-[10px] font-bold tracking-wider px-2.5 py-1 rounded-md uppercase">
          VISA
        </span>
        <span className="bg-gray-100 text-gray-500 text-[10px] font-bold tracking-wider px-2.5 py-1 rounded-md uppercase">
          MC
        </span>
        <span className="bg-gray-100 text-gray-500 text-[10px] font-bold tracking-wider px-2.5 py-1 rounded-md uppercase">
          PAYPAL
        </span>
        <span className="bg-gray-100 text-gray-500 text-[10px] font-bold tracking-wider px-2.5 py-1 rounded-md uppercase">
          APPLE
        </span>
      </div>
    </div>
  );
}
