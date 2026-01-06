"use client"

import { useState } from "react"

interface SearchBarProps{
  onSearch:(city:string)=>void;
}




export default function SearchBar({onSearch}:SearchBarProps) {
  const [city,setCity]=useState("");
  return (
  <div className="flex gap-2">
    <input
      type="text"
      value={city}
      onChange={(e) => setCity(e.target.value)}
      placeholder="Enter city name"
      className="flex-1 rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />

    <button
      onClick={() => onSearch(city)}
      className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
    >
      Search
    </button>
  </div>
);

}
