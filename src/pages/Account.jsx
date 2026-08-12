import { Link } from "react-router-dom";
import { useState } from "react";
import Wishlist from "./Wishlist";

// Icons
import {
  IoGridOutline,
  IoBagHandleOutline,
  IoHeartOutline,
  IoSettingsOutline,
  IoLogOutOutline,
  IoCheckmark,
  IoStar,
  IoChevronDown,
} from "react-icons/io5";
import { FiPackage } from "react-icons/fi";

// ==========================================
// 1. OVERVIEW COMPONENT
// ==========================================
export function OverView() {
  const stats = [
    {
      id: 1,
      icon: <FiPackage className="text-[#B45309] text-lg sm:text-xl" />,
      count: "4",
      label: "Total Orders",
    },
    {
      id: 2,
      icon: <IoCheckmark className="text-gray-700 text-lg sm:text-xl" />,
      count: "3",
      label: "Delivered",
    },
    {
      id: 3,
      icon: <IoHeartOutline className="text-gray-700 text-lg sm:text-xl" />,
      count: "0",
      label: "Wishlist",
    },
    {
      id: 4,
      icon: <IoStar className="text-gray-700 text-lg sm:text-xl" />,
      count: "7",
      label: "Reviews",
    },
  ];

  const recentOrders = [
    {
      id: "#ORD-8421",
      date: "Jan 14, 2025 · 3 items",
      status: "Delivered",
      statusColor: "bg-emerald-100 text-emerald-700",
      price: "$149.97",
    },
    {
      id: "#ORD-7883",
      date: "Dec 29, 2024 · 1 items",
      status: "Shipped",
      statusColor: "bg-blue-100 text-blue-600",
      price: "$89.99",
    },
    {
      id: "#ORD-7214",
      date: "Dec 10, 2024 · 2 items",
      status: "Delivered",
      statusColor: "bg-emerald-100 text-emerald-700",
      price: "$224.98",
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Welcome Title */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1C1917] flex items-center gap-2">
          Welcome back, Alex! 👋
        </h1>
        <p className="text-xs sm:text-sm text-gray-400 font-normal mt-1">
          Here's a summary of your account activity.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {stats.map((stat) => (
          <div
            key={stat.id}
            className="bg-white rounded-2xl p-4 sm:p-5 flex flex-col items-center justify-center text-center border border-gray-100 shadow-2xs"
          >
            <div className="mb-2">{stat.icon}</div>
            <span className="text-xl sm:text-2xl font-extrabold text-[#1C1917]">
              {stat.count}
            </span>
            <span className="text-[11px] sm:text-xs text-gray-400 font-medium mt-0.5">
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      {/* Account Info */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-2xs">
        <h2 className="text-base sm:text-lg font-bold text-[#1C1917] mb-6">
          Account Information
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-8">
          <div>
            <span className="text-[10px] sm:text-xs font-bold tracking-wider text-gray-400 uppercase block mb-1">
              FULL NAME
            </span>
            <p className="text-sm sm:text-base font-semibold text-[#1C1917]">
              Alex Johnson
            </p>
          </div>
          <div>
            <span className="text-[10px] sm:text-xs font-bold tracking-wider text-gray-400 uppercase block mb-1">
              EMAIL
            </span>
            <p className="text-sm sm:text-base font-semibold text-[#1C1917]">
              alex@example.com
            </p>
          </div>
          <div>
            <span className="text-[10px] sm:text-xs font-bold tracking-wider text-gray-400 uppercase block mb-1">
              PHONE
            </span>
            <p className="text-sm sm:text-base font-semibold text-[#1C1917]">
              +1 (555) 012-3456
            </p>
          </div>
          <div>
            <span className="text-[10px] sm:text-xs font-bold tracking-wider text-gray-400 uppercase block mb-1">
              MEMBER SINCE
            </span>
            <p className="text-sm sm:text-base font-semibold text-[#1C1917]">
              August 2023
            </p>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-2xs">
        <h2 className="text-base sm:text-lg font-bold text-[#1C1917] mb-6">
          Recent Orders
        </h2>
        <div className="flex flex-col gap-5">
          {recentOrders.map((order) => (
            <div
              key={order.id}
              className="flex items-center justify-between pb-4 border-b border-gray-50 last:border-none last:pb-0"
            >
              <div>
                <h3 className="text-sm sm:text-base font-bold text-[#1C1917]">
                  {order.id}
                </h3>
                <p className="text-xs text-gray-400 font-normal mt-0.5">
                  {order.date}
                </p>
              </div>
              <div className="flex items-center gap-3 sm:gap-4">
                <span
                  className={`px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold ${order.statusColor}`}
                >
                  {order.status}
                </span>
                <span className="text-sm sm:text-base font-extrabold text-[#1C1917]">
                  {order.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 2. MY ORDERS COMPONENT
// ==========================================
export function MyOrders() {
  const orders = [
    {
      id: "#ORD-8421",
      date: "Jan 14, 2025 · 3 items",
      status: "Delivered",
      statusColor: "bg-emerald-100 text-emerald-700",
      price: "$149.97",
    },
    {
      id: "#ORD-7883",
      date: "Dec 29, 2024 · 1 items",
      status: "Shipped",
      statusColor: "bg-blue-100 text-blue-600",
      price: "$89.99",
    },
    {
      id: "#ORD-7214",
      date: "Dec 10, 2024 · 2 items",
      status: "Delivered",
      statusColor: "bg-emerald-100 text-emerald-700",
      price: "$224.98",
    },
    {
      id: "#ORD-6590",
      date: "Nov 18, 2024 · 1 items",
      status: "Delivered",
      statusColor: "bg-emerald-100 text-emerald-700",
      price: "$59.99",
    },
  ];

  return (
    <div>
      <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1C1917] mb-6">
        My Orders
      </h1>
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-2xs">
        <div className="flex flex-col gap-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="flex items-center justify-between pb-5 border-b border-gray-100 last:border-none last:pb-0"
            >
              <div>
                <h3 className="text-sm sm:text-base font-bold text-[#1C1917]">
                  {order.id}
                </h3>
                <p className="text-xs text-gray-400 font-normal mt-0.5">
                  {order.date}
                </p>
              </div>
              <div className="flex items-center gap-3 sm:gap-5">
                <span
                  className={`px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold ${order.statusColor}`}
                >
                  {order.status}
                </span>
                <span className="text-sm sm:text-base font-extrabold text-[#1C1917]">
                  {order.price}
                </span>
                <button className="text-xs sm:text-sm font-semibold text-[#FF5500] hover:text-[#e04b00] transition-colors">
                  View
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 3. SETTINGS COMPONENT
// ==========================================
export function Settings() {
  const [notifications, setNotifications] = useState({
    shipping: true,
    recommendations: false,
    deals: true,
  });

  const toggle = (key) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1C1917]">
        Account Settings
      </h1>

      {/* Personal Information */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-2xs">
        <h2 className="text-base sm:text-lg font-bold text-[#1C1917] mb-6">
          Personal Information
        </h2>
        <form
          className="flex flex-col gap-5"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] sm:text-xs font-bold tracking-wider text-gray-400 uppercase block mb-2">
                FIRST NAME
              </label>
              <input
                type="text"
                defaultValue="Alex"
                className="w-full bg-white border border-gray-200 rounded-2xl px-4 py-3 text-xs sm:text-sm text-gray-800 font-medium focus:outline-none focus:border-[#FF5500] transition-colors"
              />
            </div>
            <div>
              <label className="text-[10px] sm:text-xs font-bold tracking-wider text-gray-400 uppercase block mb-2">
                LAST NAME
              </label>
              <input
                type="text"
                defaultValue="Johnson"
                className="w-full bg-white border border-gray-200 rounded-2xl px-4 py-3 text-xs sm:text-sm text-gray-800 font-medium focus:outline-none focus:border-[#FF5500] transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] sm:text-xs font-bold tracking-wider text-gray-400 uppercase block mb-2">
                EMAIL
              </label>
              <input
                type="email"
                defaultValue="alex@example.com"
                className="w-full bg-white border border-gray-200 rounded-2xl px-4 py-3 text-xs sm:text-sm text-gray-800 font-medium focus:outline-none focus:border-[#FF5500] transition-colors"
              />
            </div>
            <div>
              <label className="text-[10px] sm:text-xs font-bold tracking-wider text-gray-400 uppercase block mb-2">
                PHONE
              </label>
              <input
                type="text"
                defaultValue="+1 (555) 012-3456"
                className="w-full bg-white border border-gray-200 rounded-2xl px-4 py-3 text-xs sm:text-sm text-gray-800 font-medium focus:outline-none focus:border-[#FF5500] transition-colors"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="bg-[#FF5500] hover:bg-[#e04b00] text-white px-6 py-3 rounded-2xl text-xs sm:text-sm font-semibold transition-colors duration-200 shadow-2xs"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>

      {/* Notifications Toggle */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-2xs">
        <h2 className="text-base sm:text-lg font-bold text-[#1C1917] mb-6">
          Notifications
        </h2>
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between gap-4">
            <span className="text-xs sm:text-sm text-gray-600 font-medium">
              Order updates and shipping notifications
            </span>
            <button
              type="button"
              onClick={() => toggle("shipping")}
              className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors duration-200 ${
                notifications.shipping ? "bg-[#FF5500]" : "bg-gray-200"
              }`}
            >
              <div
                className={`bg-white w-4 h-4 rounded-full shadow-xs transition-transform duration-200 ${
                  notifications.shipping ? "translate-x-6" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between gap-4">
            <span className="text-xs sm:text-sm text-gray-600 font-medium">
              New arrivals and product recommendations
            </span>
            <button
              type="button"
              onClick={() => toggle("recommendations")}
              className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors duration-200 ${
                notifications.recommendations ? "bg-[#FF5500]" : "bg-gray-200"
              }`}
            >
              <div
                className={`bg-white w-4 h-4 rounded-full shadow-xs transition-transform duration-200 ${
                  notifications.recommendations
                    ? "translate-x-6"
                    : "translate-x-0"
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between gap-4">
            <span className="text-xs sm:text-sm text-gray-600 font-medium">
              Exclusive deals and promotions
            </span>
            <button
              type="button"
              onClick={() => toggle("deals")}
              className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors duration-200 ${
                notifications.deals ? "bg-[#FF5500]" : "bg-gray-200"
              }`}
            >
              <div
                className={`bg-white w-4 h-4 rounded-full shadow-xs transition-transform duration-200 ${
                  notifications.deals ? "translate-x-6" : "translate-x-0"
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 4. ACCOUNT WISHLIST TAB WRAPPER
// ==========================================
export function AccountWishlistTab() {
  return (
    <div>
      <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1C1917] mb-6">
        Wishlist
      </h1>
      <div className="bg-white rounded-3xl p-12 sm:p-16 border border-gray-100 shadow-2xs text-center flex flex-col items-center justify-center">
        <p className="text-xs sm:text-sm text-gray-400 font-medium mb-3">
          Your wishlist is empty
        </p>
        <Link
          to={"/shop"}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#FF5500] hover:text-[#e04b00] transition-colors"
        >
          Browse products <span>&rarr;</span>
        </Link>
      </div>
    </div>
  );
}

// ==========================================
// MAIN ACCOUNT PAGE COMPONENT
// ==========================================
export default function Account({}) {
  const [activeTab, setActiveTab] = useState("overview");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const tabs = [
    { id: "overview", label: "Overview", icon: IoGridOutline },
    { id: "myorders", label: "My Orders", icon: IoBagHandleOutline },
    { id: "wishlist", label: "Wishlist", icon: IoHeartOutline },
    { id: "settings", label: "Settings", icon: IoSettingsOutline },
  ];

  const currentTabObj = tabs.find((t) => t.id === activeTab);

  return (
    <div className="min-h-screen bg-[#FFFDF5] px-6 py-10 md:px-16 lg:px-24">
      {/* Breadcrumb Navigation */}
      <div className="flex items-center gap-2 text-xs font-medium text-gray-400 mb-8">
        <Link to={"/"} className="hover:text-gray-600 transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link className="text-gray-700 pointer-events-none">Account</Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sidebar Container */}
        <div className="lg:col-span-4 xl:col-span-3 flex flex-col gap-4">
          {/* User Profile Card */}
          <div className="bg-white rounded-3xl p-5 border border-gray-100 shadow-2xs flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#FF8A00] text-white flex items-center justify-center font-bold text-xl shrink-0">
              A
            </div>
            <div>
              <h2 className="text-base font-bold text-[#1C1917] leading-snug">
                Alex Johnson
              </h2>
              <p className="text-xs text-gray-400 font-normal">
                alex@example.com
              </p>
            </div>
          </div>

          {/* Desktop Sidebar Menu */}
          <div className="hidden lg:flex flex-col bg-white rounded-3xl p-3 border border-gray-100 shadow-2xs">
            <div className="flex flex-col gap-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-200 text-left ${
                      isActive
                        ? "bg-[#FFF7ED] text-[#FF5500]"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    }`}
                  >
                    <Icon className="text-lg" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-2 mt-2 border-t border-gray-100">
              <button className="flex items-center gap-3 px-4 py-3 text-xs sm:text-sm font-semibold text-[#FF4D4D] hover:bg-red-50 rounded-2xl w-full text-left transition-colors">
                <IoLogOutOutline className="text-lg" />
                <span>Log out</span>
              </button>
            </div>
          </div>

          {/* Mobile Accordion/Dropdown Selector */}
          <div className="block lg:hidden relative">
            <button
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="w-full bg-white border border-gray-100 rounded-2xl p-4 flex items-center justify-between text-xs sm:text-sm font-bold text-[#1C1917] shadow-2xs"
            >
              <div className="flex items-center gap-3">
                {currentTabObj && (
                  <currentTabObj.icon className="text-lg text-[#FF5500]" />
                )}
                <span>{currentTabObj?.label}</span>
              </div>
              <IoChevronDown
                className={`text-gray-500 transition-transform duration-200 ${
                  isMobileMenuOpen ? "rotate-180" : "rotate-0"
                }`}
              />
            </button>

            {isMobileMenuOpen && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-100 rounded-2xl shadow-xl z-30 p-2 flex flex-col gap-1">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => {
                        setActiveTab(tab.id);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold text-left transition-colors ${
                        isActive
                          ? "bg-[#FFF7ED] text-[#FF5500]"
                          : "text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      <Icon className="text-base" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Content Area Container */}
        <div className="lg:col-span-8 xl:col-span-9">
          {activeTab === "overview" && <OverView />}
          {activeTab === "myorders" && <MyOrders />}
          {activeTab === "wishlist" && <AccountWishlistTab />}
          {activeTab === "settings" && <Settings />}
        </div>
      </div>
    </div>
  );
}
