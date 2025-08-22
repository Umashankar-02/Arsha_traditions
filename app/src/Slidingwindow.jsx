import React from "react";
import { useState, useEffect } from "react";
import Slide1 from "./images/Slide1.jpg";
import Slide2 from "./images/Slide2.jpg";
import Slide3 from "./images/Slide3.jpg";
import Slide4 from "./images/Slide4.jpg";

const images = [Slide1, Slide2, Slide3, Slide4];

const Slidingwindow = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const nextImage = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };
  const prevImage = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + images.length) % images.length
    );
  };

  useEffect(() => {
    const timer = setInterval(nextImage, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="slide-container">
      <img
        src={images[currentIndex]}
        alt={`Slide ${currentIndex}`}
        className="slide-container-image"
      />
      <h1>New Collections</h1>
      <p>Styling for Womens</p>
      <button type="button" href="#" className="Slide-container-button">
        Shop Now
      </button>
    </div>
  );
};

export default Slidingwindow;
