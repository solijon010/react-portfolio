import React from "react";
import Navbar from "../components/Navbar";

function Home() {
  return (
    <>
      <header className="h-full">
        {/* navbar */}
        <Navbar />
        <Home />
      </header>
      <main>{/* section */}</main>
      <footer className="underline text-red-600">footer</footer>
    </>
  );
}

export default Home;
