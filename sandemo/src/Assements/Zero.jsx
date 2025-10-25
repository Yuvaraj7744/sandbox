import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import pp10 from "../images/pp10.jpg";
import pp11 from "../images/pp11.jpg";
import pp12 from "../images/pp12.jpg";
import pp13 from "../images/pp13.jpg";
import pp14 from "../images/pp14.jpg";
import pp15 from "../images/pp15.jpg";
import pp16 from "../images/pp16.jpg";

// Custom Arrow Components
const NextArrow = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white rounded-full p-3 shadow-lg transition-all duration-300 hover:scale-110"
      aria-label="Next slide"
    >
      <svg
        className="w-6 h-6 text-gray-800"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 5l7 7-7 7"
        />
      </svg>
    </button>
  );
};

const PrevArrow = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white rounded-full p-3 shadow-lg transition-all duration-300 hover:scale-110"
      aria-label="Previous slide"
    >
      <svg
        className="w-6 h-6 text-gray-800"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M15 19l-7-7 7-7"
        />
      </svg>
    </button>
  );
};

export default function Zero() {
  const images = [
    { id: 1, src: pp10, alt: "Product 1" },
    { id: 2, src: pp11, alt: "Product 2" },
    { id: 3, src: pp12, alt: "Product 3" },
    { id: 4, src: pp13, alt: "Product 4" },
    { id: 5, src: pp14, alt: "Product 5" },
    { id: 6, src: pp15, alt: "Product 6" },
    { id: 7, src: pp16, alt: "Product 7" },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
    appendDots: (dots) => (
      <div className="mt-8">
        <ul className="flex justify-center gap-2"> {dots} </ul>
      </div>
    ),
    customPaging: () => (
      <button className="w-2 h-2 rounded-full bg-gray-300 hover:bg-gray-500 transition-colors duration-300" />
    ),
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-16">
      {/* Header Section */}
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-serif text-gray-800 mb-4">
          Check out some of our awesome projects
        </h2>
        <p className="text-xl text-gray-600">
          with creative ideas and great design.
        </p>
      </div>

      {/* Slider Section */}
      <div className="relative px-8">
        <Slider {...settings}>
          {images.map((image) => (
            <div key={image.id} className="px-3">
              <div className="rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-80 object-cover"
                />
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
}
