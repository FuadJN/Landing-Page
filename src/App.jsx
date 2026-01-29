import { useState } from "react";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Hero from "./Components/Hero";
import Comanda from "./Components/Comanda";
import Products from "./Components/Products";
import Banner from "./Components/Banner";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Products />
      <Banner />
      <Comanda />
      <Footer />
    </>
  );
}

export default App;
