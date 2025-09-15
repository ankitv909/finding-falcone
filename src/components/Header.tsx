import React from "react";
import { useDispatch } from "react-redux";
import { resetSelections } from "../store/slices/selectionSlice";

const Header: React.FC = () => {
  const dispatch = useDispatch();

  const handleReset = () => {
    dispatch(resetSelections());
    localStorage.removeItem("findResult");
    localStorage.removeItem("findTime");
  };

  return (
    <header className="bg-gray-800 text-white p-4 shadow-md relative">
      <div className="text-center text-3xl font-bold">Finding Falcone!</div>
      <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-4 text-sm">
        <button
          onClick={handleReset}
          className="hover:underline focus:outline-none"
        >
          Reset
        </button>
        <span className="h-3 w-px bg-white opacity-100" />

        <a
          href="https://www.geektrust.com/"
          target="_blank"
          rel="noreferrer"
          className="hover:underline"
        >
          Geektrust Home
        </a>
      </div>
    </header>
  );
};

export default Header;
