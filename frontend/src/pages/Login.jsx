import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import InputTextComponent from "../components/InputTextComponent";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("user")) {
      navigate("/");
    }
  }, [])
  
  const [data, setData] = useState({
    mail: null,
    password: null,
  });
  
  const handleOnChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };
  const loginUser = (e) => {
    e.preventDefault();
    axios.post("http://localhost:3030/login", data).then((res) => {
      console.log(res.data)
      if(!res.data.error){
        localStorage.setItem("user", JSON.stringify(res.data.user));
        alert(`${res.data.user.mail} the login is correct.`);
        window.location.href = "/";
      }else{
        alert(res.data.text);
      }
    })
  }
  
  return (
    <div className="flex flex-col items-center justify-center">
      <div className="flex justify-start flex-col items-center h-full mt-10">
        <h1 className="text-lg font-bold tracking-wide uppercase m-5">Login</h1>
        <form className="flex flex-col justify-center items-center p-5 bg-white bg-opacity-30 rounded w-96">
          <InputTextComponent
          type="text"
            placeholder="Email..."
            name="mail"
            handleOnChange={handleOnChange}
          />
          <InputTextComponent
          type="password"
            placeholder="Password..."
            name="password"
            handleOnChange={handleOnChange}
          />
          <input
            onClick={loginUser}
            type="button"
            value="Send"
            className="bg-gray-800 rounded w-full text-white p-2 m-2"
          />
        </form>
      </div>
      <span
        onClick={() => navigate("/register")}
        className="text-white hover:text-black m-5"
      >
        Don't you have account?
      </span>
    </div>
  );
};

export default Login;
