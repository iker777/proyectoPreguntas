import React, { useEffect } from "react";
import leftArrow from "../icons/left-arrow.svg"
import rightArrow from "../icons/right-arrow.svg"
import { useNavigate } from "react-router-dom";

const Play = () => {
  const navigate = useNavigate()
  useEffect(() => {
    if (!localStorage.getItem("user")) {
      navigate("/login");
    }
  }, []);
  return (
    <div className="flex flex-col">
      <div
        id="question"
        className="w-full p-8 flex justify-center items-center bg-gray-800 bg-opacity-50 rounded-lg text-white text-lg"
      >
        <h1>Ask me your question?</h1>
      </div>
      <div
        id="background"
        className="flex justify-between items-center p-8 md:p-10"
      >
        <div className="w-24 rounded-lg hover:bg-white hover:bg-opacity-10 active:bg-opacity-30">
          <img src={leftArrow} className="w-28 md:w-72 rounded-full" />
        </div>
        <div>
          <img
            src="https://i.pravatar.cc/150?u=dapelu"
            className="w-40 md:w-72 rounded-full"
          />
        </div>
        <div className="w-24 rounded-lg hover:bg-white hover:bg-opacity-10 active:bg-opacity-30">
          <img src={rightArrow} className="w-28 md:w-72 rounded-full" />
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-screen">
        <div id="answers_div" className="flex flex-wrap">
          <div className="w-full text-center p-8 md:p-10 text-white bg-green-600 rounded hover:bg-green-500  active:font-bold md:w-3/6">
            <p>A - first answer</p>
          </div>
          <div className="w-full text-center p-8 md:p-10 text-white bg-red-600 rounded hover:bg-red-500  active:font-bold md:w-3/6">
            <p>B - first answer</p>
          </div>
          <div className="w-full text-center p-8 md:p-10 text-white bg-blue-600 rounded hover:bg-blue-500  active:font-bold md:w-3/6">
            <p>C - first answer</p>
          </div>
          <div className="w-full text-center p-8 md:p-10 text-white bg-yellow-600 rounded hover:bg-yellow-500  active:font-bold md:w-3/6">
            <p>D - first answer</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Play;
