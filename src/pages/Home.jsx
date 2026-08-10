import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <Hero />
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
