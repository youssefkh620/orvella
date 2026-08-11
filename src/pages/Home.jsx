import { Link } from "react-router-dom";
import Shoes from "../assets/images/shoes.svg";
import Fashion from "../assets/images/Fashion.svg";
import Electronics from "../assets/images/Electronics.svg";
import Accessories from "../assets/images/Accessories.svg";
import ProductCard from "../components/ProductCard";
import { useContext } from "react";
import { ProductsContext } from "../context/productsContext";
export default function Home() {
  return (
    <>
      <Hero />
      <Browse />
      <ProductSection />
    </>
  );
}

function Hero() {
  return (
    <section className="min-h-screen bg-[#FFFDF5] text-[#292524] px-6 py-12 md:pt-28 sm:px-12 md:px-16 lg:px-24 flex flex-col justify-center">
      <div className="max-w-2xl flex flex-col items-start gap-6">
        {/* Pill Badge */}
        <div className="inline-flex items-center gap-2 bg-[#FFECE5] text-[#FF5500] px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide">
          <span className="w-2 h-2 rounded-full bg-[#FF5500]"></span>
          <h3>New Arrivals 2025</h3>
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.15] text-[#1C1917]">
          Shop <span className="text-[#FF5500]">Smart.</span>
          <br />
          Live <span className="text-[#FF5500]">Better.</span>
        </h1>

        {/* Subtitle */}
        <p className="text-gray-500 text-base sm:text-lg leading-relaxed max-w-xl font-normal">
          Discover a curated collection of premium products — from cutting-edge
          electronics to timeless fashion pieces. Quality you can trust.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto pt-2">
          <Link
            to={"/shop"}
            className="bg-[#FF5500] hover:bg-[#e04b00] text-white font-semibold text-center px-8 py-3.5 rounded-2xl shadow-sm transition-colors duration-200"
          >
            Shop Now
          </Link>
          <Link
            to={"/shop"}
            className="bg-white hover:bg-gray-50 text-[#1C1917] border border-gray-200 font-semibold text-center px-8 py-3.5 rounded-2xl shadow-sm transition-colors duration-200"
          >
            Explore Collection
          </Link>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-3 gap-6 sm:gap-12 pt-8 mt-2 w-full max-w-lg">
          <div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1C1917]">
              10k+
            </h3>
            <p className="text-xs sm:text-sm text-gray-400 font-normal mt-0.5">
              Happy Customers
            </p>
          </div>
          <div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1C1917]">
              10k+
            </h3>
            <p className="text-xs sm:text-sm text-gray-400 font-normal mt-0.5">
              Products
            </p>
          </div>
          <div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1C1917]">
              4.9
            </h3>
            <p className="text-xs sm:text-sm text-gray-400 font-normal mt-0.5">
              Avg Rating
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Browse() {
  return (
    <section className="bg-[#FAFAF9] px-6 py-12 md:px-16 lg:px-24 relative z-0">
      {/* Header Container */}
      <div className="flex items-end justify-between mb-8">
        <div>
          <h2 className="text-xs font-bold tracking-widest text-[#FF5500] uppercase mb-1">
            Browse
          </h2>
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#1C1917]">
            Shop by Category
          </h1>
        </div>
        <Link
          className="hidden md:inline-flex items-center gap-1.5 text-xs font-bold text-[#FF5500] hover:text-[#e04b00] transition-colors"
          to={"/shop"}
        >
          View all <span>&rarr;</span>
        </Link>
      </div>

      {/* Grid Container */}
      <div className="grid grid-cols-2 gap-4 md:gap-6">
        {/* Category Card 1: Shoes */}
        <Link
          to={"/shop"}
          className="group relative aspect-square w-full overflow-hidden rounded-3xl shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-md"
        >
          <img
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            src={Shoes}
            alt="Shoes"
          />
          <span className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent"></span>
          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 text-center text-white">
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold leading-snug">
              Shoes
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 font-medium mt-0.5">
              3 items
            </p>
          </div>
        </Link>

        {/* Category Card 2: Fashion */}
        <Link
          to={"/shop"}
          className="group relative aspect-square w-full overflow-hidden rounded-3xl shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-md"
        >
          <img
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            src={Fashion}
            alt="Fashion"
          />
          <span className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent"></span>
          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 text-center text-white">
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold leading-snug">
              Shoes
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 font-medium mt-0.5">
              3 items
            </p>
          </div>
        </Link>

        {/* Category Card 3: Electronics */}
        <Link
          to={"/shop"}
          className="group relative aspect-square w-full overflow-hidden rounded-3xl shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-md"
        >
          <img
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            src={Electronics}
            alt="Electronics"
          />
          <span className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent"></span>
          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 text-center text-white">
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold leading-snug">
              Shoes
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 font-medium mt-0.5">
              3 items
            </p>
          </div>
        </Link>

        {/* Category Card 4: Accessories */}
        <Link
          to={"/shop"}
          className="group relative aspect-square w-full overflow-hidden rounded-3xl shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-md"
        >
          <img
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            src={Accessories}
            alt="Accessories"
          />
          <span className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent"></span>
          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 text-center text-white">
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold leading-snug">
              Shoes
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 font-medium mt-0.5">
              3 items
            </p>
          </div>
        </Link>
      </div>
    </section>
  );
}

function ProductSection() {
  const { products } = useContext(ProductsContext);

  return (
    <section className="bg-[#FFFDF5] px-6 py-12 md:px-16 lg:px-24">
      {/* Section Header */}
      <div className="flex items-end justify-between mb-8">
        <div>
          <h2 className="text-xs font-bold tracking-widest text-[#FF5500] uppercase mb-1">
            Handpicked
          </h2>
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#1C1917]">
            Featured Products
          </h1>
        </div>
        <Link
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF5500] hover:text-[#e04b00] transition-colors"
          to={"/shop"}
        >
          View all <span>&rarr;</span>
        </Link>
      </div>

      {/* Responsive Products Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {products.slice(0, 8).map((product) => (
          <Link to={`/productdetails/${product.id}`} key={product.id}>
            <ProductCard product={product}></ProductCard>
          </Link>
        ))}
      </div>
    </section>
  );
}
