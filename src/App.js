import React from "react";
import "./App.css";
import Toaster from "react-hot-toast";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Components Import

import Home from "./components/pages/Home/Home";
import About from "./components/pages/About/About";
import Contact from "./components/pages/Contact/Contact";
import Services from "./components/pages/Services/Services";
import Careers from "./components/pages/Careers/Careers";

// Common Components

import Header from "./components/pages/Common/Header";
import Footer from "./components/pages/Common/Footer";
import FloatingMenu from "./components/pages/Common/FloatingMenu";
import Preloader from "./components/pages/Common/Preloader";

// Terms

import Terms from "./components/pages/Legal/Terms";
import Privacy from "./components/pages/Legal/Privacy";
import GDPR from "./components/pages/Legal/GDPR";

// End of Components Import

function App() {
  return (
    <div className="App">
      <FloatingMenu />
      <BrowserRouter>
        <Toaster
          position="bottom-center"
          reverseOrder={false}
          containerClassName=""
          containerStyle={{}}
          toastOptions={{
            loading: {
              duration: 2000,
              theme: {
                primary: "green",
                secondary: "black",
              },
              style: {
                background: "#363636",
                color: "#fff",
                width: "100%",
              },
            },
            success: {
              duration: 3000,
              theme: {
                primary: "green",
                secondary: "black",
              },
              style: {
                background: "#fafafa",
                color: "var(--white)",
                width: "100%",
              },
            },
            error: {
              duration: 3000,
              theme: {
                primary: "green",
                secondary: "black",
              },
              style: {
                background: "#363636",
                color: "#fff",
                width: "100%",
              },
            },
          }}
        />
        <Preloader />
        <Header />
        <Routes>
          <Route exact path="/" element={<Home />} />
          <Route exact path="/about" element={<About />} />
          <Route exact path="/contact" element={<Contact />} />
          <Route exact path="/services" element={<Services />} />
          <Route exact path="/careers" element={<Careers />} />
          <Route exact path="/terms" element={<Terms />} />
          <Route exact path="/privacy" element={<Privacy />} />
          <Route exact path="/GDPR" element={<GDPR />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
