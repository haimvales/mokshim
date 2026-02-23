import React from "react";
import { Route, Routes } from 'react-router-dom';
import Grid_layout from "./comps/Grid_layout";

export default function App() {
  return (
    <div className="bg-blue-800 h-screen flex-col items-center justify-center content-center">
      <div className="flex items-center justify-center border">
        <h1 className="text-white text-3xl">find the</h1>
        <h1 className="text-red-700 text-4xl">Secret color!</h1>
        <span className="bg-pink-900 h-10 w-10 border border-orange-500"></span>
      </div>

      <Routes>
        <Route path="/" element={<Grid_layout />} />

      </Routes>

      <div className="flex-col border text-center ">
        <h1 className="text-white text-3xl shadow-2xl">click: 12</h1>
        <h1 className="text-yellow-300 text-1xl">Keep Searching!</h1>
      </div>
    </div>
  );
}
