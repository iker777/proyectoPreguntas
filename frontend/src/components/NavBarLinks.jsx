import {Link } from "react-router-dom";

const NavBarItems = ({ulClasses, getUser}) => {
  return (
    <>
      {getUser() ? (
        <ul className={ulClasses}>
          <li className="text-center">
            <Link
              className="text-white hover:bg-gray-700 p-3 rounded focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
              to="/"
            >
              Let's play
            </Link>
          </li>
          <li className="text-center">
            <Link
              className="text-white hover:bg-gray-700 p-3 rounded focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
              to="/statistics"
            >
              Statistics
            </Link>
          </li>
          {getUser().isAdmin && (
            <li className="text-center">
              <Link
                className="text-white hover:bg-gray-700 p-3 rounded focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                to="/create"
              >
                Create question
              </Link>
            </li>
          )}
        </ul>
      ) : (
        <ul className={ulClasses}>
          <li className="text-center">
            <Link
              className="text-white hover:bg-gray-700 p-3 rounded focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
              to="/login"
            >
              Login
            </Link>
          </li>
          <li className="text-center">
            <Link
              className="text-white hover:bg-gray-700 p-3 rounded focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
              to="/register"
            >
              Register
            </Link>
          </li>
        </ul>
      )}
    </>
  );
};

export default NavBarItems;


