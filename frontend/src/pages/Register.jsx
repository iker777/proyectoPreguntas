import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import InputTextComponent from "../components/InputTextComponent";
import axios from "axios";

const Register = () => {
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("user")) {
      navigate("/");
    }
  }, []);

  const [adminFieldChecked, setAdminFieldChecked] = useState(false);

  const [data, setData] = useState({
    mail: null,
    password: null,
    isAdmin: adminFieldChecked,
    adminPassword: null
  });

  const handleOnChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const handleCheckBox = (e) => {
    setAdminFieldChecked(e.target.checked);
    setData({
      ...data,
      [e.target.name]: e.target.checked,
    });
  }
  const registerNewUser = (e) => {
    e.preventDefault();
    console.log(data)
    axios.post( ).then((res) => {
      // console.log(res.data.text);
      if (res.data.newUserRegisted) {
        localStorage.setItem("user", JSON.stringify(res.data.user));
        alert(
          `${res.data.user.mail} is registed, you are in the app`
        );
        window.location.href = "/";
      }else{
        alert(res.data.text);
      }
    });
    
  };
  return (
    <div className="flex flex-col items-center justify-center">
      <div className="flex justify-start flex-col items-center h-full mt-10">
        <h1 className="text-lg font-bold tracking-wide uppercase m-5">
          Register
        </h1>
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
          <div className="justify-self-start w-full">
            <input
              type="checkbox"
              name="isAdmin"
              className="mr-1"
              onClick={(e) => handleCheckBox(e)}
            />
            <label className="text-white text-sm">
              Do you want to be question creator?
            </label>
          </div>
          {adminFieldChecked && (
            <InputTextComponent
            type="password"
              placeholder="Admin password..."
              name="adminPassword"
              handleOnChange={handleOnChange}
            />
          )}
          <input
            onClick={registerNewUser}
            type="button"
            value="Send"
            className="bg-gray-800 rounded w-full text-white p-2 m-2"
          />
        </form>
      </div>
      <span
        onClick={() => navigate("/login")}
        className="text-white hover:text-black mt-5"
      >
        Already have an account?
      </span>
    </div>
  );
};

export default Register;
