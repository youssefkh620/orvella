import { useContext } from "react";
import { ProductsContext } from "../context/productsContext";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { IoIosHeartEmpty } from "react-icons/io";

export default function Wishlist() {
  const { wishList } = useContext(ProductsContext);

  return (
    <div className="min-h-screen bg-[#FFFDF5] px-6 py-26 md:px-16 lg:px-24">
      {/* Page Header Container */}
      <div className="mb-8">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center ga  p-2 text-xs font-medium text-gray-400 mb-4">
          <Link to={"/"} className="hover:text-gray-600 transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link className="text-gray-700 pointer-events-none">Wishlist</Link>
        </div>

        {/* Title & Items Counter */}
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#1C1917] mb-1">
          My Wishlist
        </h1>
        {wishList.length > 0 && (
          <p className="text-xs sm:text-sm text-gray-400 font-normal">
            {wishList.length} items saved
          </p>
        )}
      </div>

      {/* Conditional Content Rendering */}
      {wishList.length === 0 ? (
        /* Empty State Section */
        <section className="flex flex-col items-center justify-center text-center py-16 md:py-24 max-w-md mx-auto">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#FFF0EB] flex items-center justify-center text-[#FF5500] text-3xl sm:text-4xl mb-6 shadow-xs">
            <IoIosHeartEmpty />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1C1917] mb-2">
            Your wishlist is empty
          </h1>
          <p className="text-sm sm:text-base text-gray-400 font-normal mb-8 leading-relaxed max-w-sm">
            Save items you love and come back to them later.
          </p>
          <Link
            to={"/shop"}
            className="bg-[#FF5500] hover:bg-[#e04b00] text-white font-semibold text-sm px-8 py-3.5 rounded-2xl shadow-sm transition-colors duration-200 w-full sm:w-auto text-center"
          >
            Explore Products
          </Link>
        </section>
      ) : (
        /* Wishlist Products Grid Section */
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {wishList.map((product) => (
            <Link to={`/productdetails/${product.id}`} key={product.id}>
              <ProductCard product={product}></ProductCard>
            </Link>
          ))}
        </section>
      )}
    </div>
  );
}
