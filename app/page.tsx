"use client"
import SearchBar from "@/src/components/SearchBar";

export default function Home(){
  const handleSearch=(city:string)=>{
    console.log("Searching for",city);
  };

  return(
    <main className="min-h-screen p-4">
      <SearchBar onSearch={handleSearch}></SearchBar>
    </main>
  )
}