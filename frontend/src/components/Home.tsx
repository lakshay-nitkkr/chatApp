import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  return (
    <>
      <button
        className="cursor-pointer border-2 p-4 rounded-lg text-gray-200"
        onClick={() => navigate("/create-new")}
      >
        Create New Room
      </button>
    </>
  );
};

export default Home;
