import { IoBagHandleOutline, IoMenu } from "react-icons/io5";
import { IoMdClose, IoIosHeartEmpty } from "react-icons/io";
import { HiOutlineUser } from "react-icons/hi2";
import { NavLink, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Logo from "../assets/images/Logo.svg";

export default function Navbar() {
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    const handelscroll = () => {
      setScroll(window.scrollY);
    };

    window.addEventListener("scroll", handelscroll);

    return () => {
      window.removeEventListener("scroll", handelscroll);
    };
  }, []);

  return (
    <>
      {/* Desktop Navbar */}
      <nav
        className={`hidden md:flex items-center justify-between px-8 py-4 border-b border-gray-100 ${
          scroll
            ? "bg-white/40 backdrop-blur-xl"
            : "bg-white backdrop-blur-none"
        } fixed top-0 left-0 z-50 w-full`}
      >
        <div className="flex items-center gap-2">
          <img src={Logo} alt="Shopiq Logo" className="h-9 w-auto" />
        </div>

        <ul className="hidden text-sm font-medium text-gray-700 md:flex items-center gap-2">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "text-[#F54900] bg-[#FFF7ED] rounded-xl py-2 px-5 font-semibold transition-colors duration-200"
                : "py-2 px-5 hover:text-gray-900 transition-colors duration-200"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/shop"
            className={({ isActive }) =>
              isActive
                ? "text-[#F54900] bg-[#FFF7ED] rounded-xl py-2 px-5 font-semibold transition-colors duration-200"
                : "py-2 px-5 hover:text-gray-900 transition-colors duration-200"
            }
          >
            Shop
          </NavLink>

          <NavLink
            to="/wishlist"
            className={({ isActive }) =>
              isActive
                ? "text-[#F54900] bg-[#FFF7ED] rounded-xl py-2 px-5 font-semibold transition-colors duration-200"
                : "py-2 px-5 hover:text-gray-900 transition-colors duration-200"
            }
          >
            Wishlist
          </NavLink>

          <NavLink
            to="/account"
            className={({ isActive }) =>
              isActive
                ? "text-[#F54900] bg-[#FFF7ED] rounded-xl py-2 px-5 font-semibold transition-colors duration-200"
                : "py-2 px-5 hover:text-gray-900 transition-colors duration-200"
            }
          >
            Account
          </NavLink>
        </ul>

        <div className="hidden md:flex items-center gap-5">
          <button className="text-gray-600 hover:text-black text-xl transition-colors">
            <IoIosHeartEmpty />
          </button>

          <button className="text-gray-600 hover:text-black text-xl transition-colors">
            <HiOutlineUser />
          </button>

          <Link
            to={"/cart"}
            className="flex items-center gap-2 bg-[#FF5500] text-white px-5 py-2.5 rounded-full font-medium text-sm hover:bg-[#e04b00] transition-colors shadow-sm"
          >
            <IoBagHandleOutline className="text-lg" />
            <span>Cart</span>
          </Link>
        </div>
      </nav>

      {/* Mobile Header Bar */}
      <div className="flex fixed w-full left-0 top-0 md:hidden items-center justify-between px-4 py-3 z-50">
        {/* خلفية الهيدر منفصلة عشان تأثير الـ blur ميبوظش القائمة الجانبية وقت السكرول */}
        <div
          className={`absolute inset-0 z-[-1] border-b border-gray-100 ${
            scroll ? "bg-white/40 backdrop-blur-xl" : "bg-white"
          }`}
        ></div>

        <img
          src={Logo}
          alt="Shopiq Logo"
          className="h-8 w-auto relative z-10"
        />

        <div className="flex items-center gap-4 relative z-10">
          <button className="text-gray-700 text-xl">
            <IoBagHandleOutline />
          </button>

          <MobilMenu />
        </div>
      </div>
    </>
  );
}

function MobilMenu() {
  const [isActive, setIsActive] = useState(false);

  const toggleIsActive = () => {
    setIsActive((prev) => !prev);
  };

  const closeMenu = () => {
    setIsActive(false);
  };

  return (
    <menu className="md:hidden m-0 p-0">
      {/* Mobile Toggle Button */}
      <button
        className="text-2xl text-gray-700 flex items-center justify-center p-1"
        onClick={toggleIsActive}
      >
        {isActive ? <IoMdClose /> : <IoMenu />}
      </button>

      {/* Backdrop */}
      {isActive && (
        <div
          className="fixed inset-0 z-55 bg-black/30 backdrop-blur-sm"
          onClick={closeMenu}
        />
      )}

      {/* Slide-out Menu Drawer - تم تعديل w-70 إلى w-72 */}
      <div
        className={`fixed top-0 left-0 bottom-0 z-60 w-72 bg-white flex flex-col justify-between p-5 transition-transform duration-300 ease-in-out shadow-2xl ${
          isActive ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          {/* Drawer Header */}
          <div className="flex items-center justify-between pb-6 mb-4 border-b border-gray-100">
            <img src={Logo} alt="Shopiq Logo" className="h-8 w-auto" />

            <button
              onClick={closeMenu}
              className="text-gray-400 hover:text-gray-600 text-lg p-1"
            >
              <IoMdClose />
            </button>
          </div>

          {/* Drawer Nav Links */}
          <ul className="text-sm font-medium text-gray-700 flex flex-col gap-1">
            <NavLink
              to="/"
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive
                  ? "text-[#F54900] bg-[#FFF7ED] rounded-xl py-2.5 px-4 font-semibold w-full block transition-colors duration-200"
                  : "py-2.5 px-4 w-full block hover:bg-gray-50 rounded-xl transition-colors duration-200"
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/shop"
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive
                  ? "text-[#F54900] bg-[#FFF7ED] rounded-xl py-2.5 px-4 font-semibold w-full block transition-colors duration-200"
                  : "py-2.5 px-4 w-full block hover:bg-gray-50 rounded-xl transition-colors duration-200"
              }
            >
              Shop
            </NavLink>

            <NavLink
              to="/wishlist"
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive
                  ? "text-[#F54900] bg-[#FFF7ED] rounded-xl py-2.5 px-4 font-semibold w-full block transition-colors duration-200"
                  : "py-2.5 px-4 w-full block hover:bg-gray-50 rounded-xl transition-colors duration-200"
              }
            >
              Wishlist
            </NavLink>

            <NavLink
              to="/account"
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive
                  ? "text-[#F54900] bg-[#FFF7ED] rounded-xl py-2.5 px-4 font-semibold w-full block transition-colors duration-200"
                  : "py-2.5 px-4 w-full block hover:bg-gray-50 rounded-xl transition-colors duration-200"
              }
            >
              Account
            </NavLink>
          </ul>
        </div>

        {/* Drawer Footer Action Button */}
        <div className="pt-4 border-t border-gray-100">
          <button className="w-full bg-[#FF5500] text-white py-3 rounded-xl font-medium text-sm hover:bg-[#e04b00] transition-colors shadow-sm">
            Sign In
          </button>
        </div>
      </div>
    </menu>
  );
}
