import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Statistics = () => {
  const navigate = useNavigate()
  useEffect(() => {
    if (!localStorage.getItem("user")) {
      navigate("/login");
    }
  }, []);
  return <div>Statistics</div>;
};

export default Statistics;
