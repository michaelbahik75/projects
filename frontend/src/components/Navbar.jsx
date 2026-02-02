import { Link } from "react-router-dom";
import NavbarSearch from "./NavbarSearch.jsx";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { IoPersonCircleOutline } from "react-icons/io5";
function Navbar() {
  return (
    <>
      <div className="p-10">
        {/* Top div */}

        <div className="flex justify-end items-center gap-5 text-white">
          <Link to="/contact" className="px-4 py-2 hover:text-blue-600">
            Contact Us
          </Link>
          <Link to="/faq" className="px-4 py-2 hover:text-blue-600">
            FAQ
          </Link>
          <Link to="/support" className="px-4 py-2 hover:text-blue-600">
            Support
          </Link>
        </div>

        {/* second div */}
        <div className="flex justify-between items-center mt-10 px-10">
          {/* Left */}
          <div className="flex items-center justify-content">
            <Link to="/" className="font-pacifico text-4xl text-white mr-10">
              Logo
            </Link>

            <div className="flex items-center gap-5 text-white">
              <Link to="/" className="px-4 py-2 hover:text-blue-400">
                Home
              </Link>
              <Link to="/products" className="px-4 py-2 hover:text-blue-400">
                Products
              </Link>
              <Link to="/customize" className="px-4 py-2 hover:text-blue-400">
                Customize
              </Link>
              <Link to="/about" className="px-4 py-2 hover:text-blue-400">
                About
              </Link>
            </div>
          </div>
          {/* right div */}
          <div className="flex items-center gap-8 text-white mr-10">
            <NavbarSearch />
            <AiOutlineShoppingCart size={24} />
            <IoPersonCircleOutline size={28} />
          </div>
        </div>
      </div>
    </>
  );
}
export default Navbar;
