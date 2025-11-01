import React, { useDebugValue, useEffect, useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

export default function Category() {
  const [slide, setSlide] = useState(0);
  const [categories, setCategory] = useState([
    {
      image: "images/istockphoto-146807105-612x612.jpg",
      path: "north-indian",
    },
    {
      image: "images/istockphoto-146807105-612x612.jpg",
      path: "south-indian",
    },
    {
      image: "images/istockphoto-146807105-612x612.jpg",
      path: "north-south-indian",
    },
    {
      image: "images/istockphoto-146807105-612x612.jpg",
      path: "south-north-indian",
    },
    {
      image: "images/istockphoto-146807105-612x612.jpg",
      path: "west-indian",
    },
    {
      image: "images/istockphoto-146807105-612x612.jpg",
      path: "east-indian",
    },
    {
      image: "images/istockphoto-146807105-612x612.jpg",
      path: "west-east-indian",
    },
    {
      image: "images/istockphoto-146807105-612x612.jpg",
      path: "east-west-indian",
    },
    {
      image: "images/istockphoto-146807105-612x612.jpg",
      path: "north-east-indian",
    },
    {
      image: "images/istockphoto-146807105-612x612.jpg",
      path: "north-west-indian",
    },
    {
      image: "images/istockphoto-146807105-612x612.jpg",
      path: "south-west-indian",
    },
    {
      image: "images/istockphoto-146807105-612x612.jpg",
      path: "south-east-indian",
    },
    {
      image: "images/istockphoto-146807105-612x612.jpg",
      path: "west-indian",
    },
    {
      image: "images/istockphoto-146807105-612x612.jpg",
      path: "east-indian",
    },
    {
      image: "images/istockphoto-146807105-612x612.jpg",
      path: "west-east-indian",
    },
    {
      image: "images/istockphoto-146807105-612x612.jpg",
      path: "east-west-indian",
    },
    {
      image: "images/istockphoto-146807105-612x612.jpg",
      path: "north-east-indian",
    },
    {
      image: "images/istockphoto-146807105-612x612.jpg",
      path: "north-west-indian",
    },
    {
      image: "images/istockphoto-146807105-612x612.jpg",
      path: "south-west-indian",
    },
    {
      image: "images/istockphoto-146807105-612x612.jpg",
      path: "south-east-indian",
    },
  ]);

  // const fetchCategory = async () => {
  //   const response = await fetch("http://localhost:5000/categories");
  //   const data = await response.json();
  //   setCategory(data);
  // };

  // useEffect(() => {
  //   fetchCategory();
  // }, []);
  const nextSlide = () => {
    console.log(categories.length);
    console.log(slide);
    if (categories.length - 8 == slide) return false;
    setSlide(slide + 3);
  };

  const prevSlide = () => {
    if (slide == 0) return false;
    setSlide(slide - 3);
  };

  return (
    <div className="max-w-[1200px] mx-auto ">
      <div className="flex items-center justify-between">
        <div className="text-[25px] font-bold">What's on your mind?</div>
        <div className="flex">
          <div
            className="flex items-center justify-center w-[30px] h-[30px] bg-[#e2e2e7] rounded-full mx-2"
            onClick={prevSlide}
          >
            <FaArrowLeft />
          </div>
          <div
            className="flex items-center justify-center w-[30px] h-[30px] bg-[#e2e2e7] rounded-full mx-2"
            onClick={nextSlide}
          >
            <FaArrowRight />
          </div>
        </div>
      </div>
      <div className="flex border border-red-600 overflow-hidden">
        {categories.map((cat, index) => {
          return (
            <div
              style={{
                transform: `translateX(-${slide * 100}%)`,
              }}
              key={index}
              className="w-[150px] shrink-0"
            >
              <img src={cat.image} alt="" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
