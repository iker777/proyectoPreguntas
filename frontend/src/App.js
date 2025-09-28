import { BrowserRouter, Routes, Route} from "react-router-dom";
import Create from "./pages/Create";
import Login from "./pages/Login";
import Play from "./pages/Play";
import Register from "./pages/Register";
import Statistics from "./pages/Statistics";
import Logo from "./icons/logo.svg"
import MenuIcon from "./icons/menu.svg"
import UserIcon from "./icons/userIcon.svg"
import xIcon from "./icons/xIcon.svg"
import NavBarItems from "./components/NavBarLinks";
import { useRef, useState } from "react";

function App() {

  const lgScreenClasses = "md:flex hidden justify-around p-4";
  const smScreenClasses = "flex justify-around p-4";
  const dropdownMenu = useRef(null);
  const logoutBtnDiv = useRef(null);
  const [isMenuExpanded, setIsMenuExpanded] = useState(false);

  const getUser = () => {
    return JSON.parse(localStorage.getItem("user"));
  };
  
  const logout = () => {
    localStorage.removeItem("user");
    window.location.href = "/";
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-general relative">
        <div className="bg-gray-800">
          <nav className="flex p-6 justify-between items-center h-24">
            <div
              onClick={() => {
                dropdownMenu.current.classList.toggle("hidden");
                setIsMenuExpanded(!isMenuExpanded);
              }}
              className="block md:hidden text-gray-400 hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white p-2 rounded"
            >
              <img className="w-6" src={isMenuExpanded ? xIcon : MenuIcon} />
            </div>
            <div
              className="absolute top-24 w-full left-0 bg-gray-800 hidden"
              ref={dropdownMenu}
            >
              <NavBarItems ulClasses={smScreenClasses} getUser={getUser} />
            </div>
            <div onClick={() => window.location.href = "/"}>
              <img
                className="text-white hover:text-blue-500 w-11 max-w-none"
                src={Logo}
                alt="Logo"
              />
            </div>
            <NavBarItems ulClasses={lgScreenClasses} getUser={getUser} />
            {getUser() && (
              <div className="w-20 relative">
                <img
                  className="w-12 max-w-none text-gray-400 hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white p-2 rounded"
                  src={UserIcon}
                  alt="Logo"
                  onClick={() =>
                    logoutBtnDiv.current.classList.toggle("hidden")
                  }
                />
                <div className="absolute top-11 hidden" ref={logoutBtnDiv}>
                  <button
                    className="text-white hover:underline"
                    onClick={logout}
                  >
                    Logout
                  </button>
                </div>
              </div>
            )}
          </nav>
        </div>
        <Routes>
          <Route exact path="/create" element={<Create />} />
          <Route exact path="/login" element={<Login />} />
          <Route exact path="/register" element={<Register />} />
          <Route exact path="/" element={<Play />} />
          <Route exact path="/statistics" element={<Statistics />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
