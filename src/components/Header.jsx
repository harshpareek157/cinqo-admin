import React, { useState } from "react";
import { CiDiscount1 } from "react-icons/ci";
import { FaCartPlus } from "react-icons/fa";
import { IoIosLogIn, IoIosSearch } from "react-icons/io";
import { IoHelpCircleOutline } from "react-icons/io5";
import { RxCaretDown } from "react-icons/rx";

export default function Header() {
  const [toggle, setToggle] = useState(false);

  const showSideMenu = () => {
    setToggle(true);
  };
  const hideSideMenu = () => {
    setToggle(false);
  };

  const links = [
    {
      icon: <IoIosSearch />,
      name: "Search",
    },
    {
      icon: <CiDiscount1 />,
      name: "Offers",
      sup: "New",
    },
    {
      icon: <IoHelpCircleOutline />,
      name: "Help",
    },
    {
      icon: <IoIosLogIn />,
      name: "Sign In",
    },
    {
      icon: <FaCartPlus />,
      name: "Cart",
      sup: "(2)",
    },
  ];
  return (
    <>
      <div
        className="black-overlay w-full h-full fixed duration-500"
        onClick={hideSideMenu}
        style={{
          opacity: toggle ? 1 : 0,
          visibility: toggle ? "visible" : "hidden",
        }}
      >
        <div
          onClick={(e) => {
            e.stopPropagation();
          }}
          className="w-[500px] bg-white h-full absolute duration-[400ms]"
          style={{
            left: toggle ? "0%" : "-100%",
          }}
        >
          {" "}
        </div>
      </div>
      <header className="p-[15px] shadow-xl">
        <div className="max-w-[1200px] mx-auto flex items-center">
          <div className="w-[100px]">
            <img src="images/swiggy-logo.png" alt="" className="w-full" />
          </div>
          <div className="">
            <span className="font-bold border-b-[3px]">Ratanada</span> Jodhpur,
            Rajasthan, India{" "}
            <RxCaretDown
              onClick={showSideMenu}
              className="inline text-[#fc8019] cursor-pointer"
              fontSize={25}
            />
          </div>
          <nav className="flex list-none ml-auto gap-10 text-[18px] font-semibold">
            {/* <li>
              <IoIosSearch />
              Search
            </li>
            <li>Offers</li>
            <li>Help</li>
            <li>Sign In</li>
            <li>Cart</li> */}
            {links.map((link, index) => {
              return (
                <li
                  key={index}
                  className="flex gap-2 items-center hover:text-[#fc8019]"
                >
                  {link.icon}
                  {link.name}
                  <sup>{link.sup}</sup>
                </li>
              );
            })}
          </nav>
        </div>
      </header>
    </>
  );
}
