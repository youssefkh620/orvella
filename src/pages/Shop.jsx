import { useContext, useState } from "react";
import { ProductsContext } from "../context/productsContext";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { IoChevronDown } from "react-icons/io5";

export default function Shop() {
  const { products } = useContext(ProductsContext);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const categories = [
    { label: "All Categories", value: "all" },
    { label: "Beauty", value: "beauty" },
    { label: "Fragrances", value: "fragrances" },
    { label: "Furniture", value: "furniture" },
    { label: "Groceries", value: "groceries" },
  ];

  const filterProducts = products
    .filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase()),
    )
    .filter((product) =>
      category === "all" ? true : product.category === category,
    );

  const selectedCategoryLabel =
    categories.find((c) => c.value === category)?.label || "All Categories";

  return (
    <>
      <section className="min-h-screen bg-[#FFFDF5] px-6 py-12 md:px-16 lg:px-24">
        {/* Header and Controls Area */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          {/* Breadcrumbs & Title */}
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-gray-400 mb-4">
              <Link to={"/"} className="hover:text-gray-600 transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link className="text-gray-700 pointer-events-none">Shop</Link>
            </div>

            <h1 className="text-3xl md:text-4xl font-extrabold text-[#1C1917] mb-1">
              All Products
            </h1>

            <p className="text-xs sm:text-sm text-gray-400 font-normal">
              {filterProducts.length} products found
            </p>
          </div>

          {/* Search Input & Custom Select Dropdown */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            {/* Search Bar */}
            <div className="relative w-full sm:w-64">
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-2xl px-4 py-2.5 text-xs sm:text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#FF5500] transition-colors shadow-xs"
              />
            </div>

            {/* Custom Styled Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsDropdownOpen((prev) => !prev)}
                className="flex items-center justify-between gap-3 bg-white border border-gray-200 rounded-2xl px-4 py-2.5 text-xs sm:text-sm text-gray-700 hover:border-gray-300 focus:outline-none focus:border-[#FF5500] transition-all shadow-xs min-w-[160px]"
              >
                <span>{selectedCategoryLabel}</span>
                <IoChevronDown
                  className={`text-gray-500 transition-transform duration-200 ${
                    isDropdownOpen ? "rotate-180" : "rotate-0"
                  }`}
                />
              </button>

              {/* Dropdown Menu List */}
              {isDropdownOpen && (
                <>
                  {/* Backdrop to close on click outside */}
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setIsDropdownOpen(false)}
                  />

                  <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-100 rounded-2xl shadow-xl z-20 py-1.5 overflow-hidden transition-all animate-in fade-in zoom-in-95 duration-150">
                    {categories.map((item) => (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => {
                          setCategory(item.value);
                          setIsDropdownOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2.5 text-xs sm:text-sm transition-colors ${
                          category === item.value
                            ? "bg-[#FFF7ED] text-[#FF5500] font-semibold"
                            : "text-gray-700 hover:bg-gray-50 font-medium"
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {filterProducts.map((product) => (
            <ProductCard key={product.id} product={product}></ProductCard>
          ))}
        </div>
      </section>
    </>
  );
}
