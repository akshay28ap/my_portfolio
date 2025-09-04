"use client"
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { assets } from "@/assets/assets";

const Navbar = ({isDarkMode, setIsDarkMode}) => {
  const [isScroll, setIsScroll] = useState(false)
  const sideMenuRef = useRef()

  const openMenu = () => {
    sideMenuRef.current.style.transform = "translatex(-16rem)"
  }
  const closeMenu = () => {
    sideMenuRef.current.style.transform = "translatex(16rem)"
  }

  useEffect(()=>{
    window.addEventListener('scroll', () => {
      if(scrollY > 0){
        setIsScroll(true)
      }else{
        setIsScroll(false)
      }
    })
  },[])

  return (
    <>
    <div className="fixed top-0 right-0 w-11/12 -z-10 translate-y-[-50%] dark:hidden">
      <Image src={assets.header_bg_color} alt="" className="w-full"/>
    </div>
      <nav className={`w-full fixed px-5 lg:px-8 xl:px-[8%] py-4 flex items-center justify-between 
      z-50 ${isScroll ? "bg-white-900 bg-opacity-50 backdrop-blur-lg shadow-sm dark:bg-black dark:shadow-white/20":""}`}>
        <a href="#top">
          <Image
            src={isDarkMode? assets.logo_dark : assets.logo}
            className="w-28 cursor-pointer mr-14"
            alt=""
          ></Image>
        </a>
        <ul className={`hidden md:flex items-center gap-6 lg:gap-8 rounded-full px-12 py-3 ${isScroll ? "" : 
          "bg-white/60 shadow-sm dark:border dark:border-white/50 dark:bg-transparent"}`}>
          <li>
            <a className="font-Ovo" href="#top">Home</a>
          </li>
          <li>
            <a className="font-Ovo" href="#about">About me</a>
          </li>
          <li>
            <a className="font-Ovo" href="#education">Education</a>
          </li>
          <li>
            <a className="font-Ovo" href="#services">Services</a>
          </li>
          <li>
            <a className="font-Ovo" href="#work">My work</a>
          </li>
          <li>
            <a className="font-Ovo" href="#contact">Contact</a>
          </li>
        </ul>

        <div className="flex items-center gap-4">
          {/* <button className="hover:cursor-pointer" onClick={() => setIsDarkMode(prev => !prev)}>
            <Image src={isDarkMode ? assets.sun_icon : assets.moon_icon} alt="" className="w-6"/>
          </button> */}
          <a href="#contact" className="hidden font-Ovo lg:flex items-center gap-3 px-10 border border-gray-500 rounded-full ml-4 dark:border-white/50">
            Contact{" "}
            <Image src={isDarkMode ? assets.arrow_icon_dark : assets.arrow_icon} className="w-3" alt=""></Image>
          </a>
          <button className="block md:hidden ml-3">
            <Image src={isDarkMode ? assets.menu_white : assets.menu_black} alt="" className="w-6" onClick={openMenu}/>
          </button>
        </div>
        {/* ---------mobile-menu--------- */}
        <ul ref={sideMenuRef} className="flex md:hidden flex-col gap-4 py-20 px-10 fixed -right-64 top-0
        bottom-0 w-64 z-50 h-screen bg-rose-50 transition duration-500 dark:bg-indigo-900 dark:text-white">
          <div className="absolute right-6 top-6" onClick={closeMenu}>
            <Image src={isDarkMode ? assets.close_white : assets.close_black} alt="" className="w-5 cursor-pointer"/>
          </div>
          <li>
            <a className="font-Ovo" href="#top" onClick={closeMenu}>Home</a>
          </li>
          <li>
            <a className="font-Ovo" href="#about" onClick={closeMenu}>About me</a>
          </li>
          <li>
            <a className="font-Ovo" href="#education" onClick={closeMenu}>Education</a>
          </li>
          <li>
            <a className="font-Ovo" href="#services" onClick={closeMenu}>Services</a>
          </li>
          <li>
            <a className="font-Ovo" href="#work" onClick={closeMenu}>My work</a>
          </li>
          <li>
            <a className="font-Ovo" href="#contact" onClick={closeMenu}>Contact</a>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default Navbar;
