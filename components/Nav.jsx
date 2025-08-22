"use client";

import { useState } from "react";
import Image from "next/image";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md fixed top-0 left-0 z-10 w-full">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between md:justify-start h-20">
          <div className="hidden md:flex gap-10 items-center justify-around w-full text-red-600">
            <div className="flex justify-between items-center gap-2">
              <Image
                className=" py-1"
                src="/logo.png"
                width={75}
                height={10}
                alt="Picture of the author"
              />
              <h1 className="text-3xl ">Chiefskingdom GDL</h1>
            </div>
            <div className="flex justify-between items-center gap-10">
              <a href="#home">Inicio</a>
              <a href="#products">Joyeria</a>

              <a href="#aboutUs">Nosotros</a>
              <a href="#contact">Contacto</a>
            </div>
            <div className="flex justify-between items-center gap-10">
              <a href="#home">Facebook</a>
              <a href="#products">Whatsapp</a>

              <a href="#aboutUs">X</a>
              <a href="#contact">Contacto</a>
            </div>
          </div>

          <Image
            className="md:hidden p-4"
            src="/logo.png"
            width={150}
            height={225}
            alt="Picture of the author"
          />

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-400 focus:outline-none cursor-pointer"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div
        className={` z-10 fixed top-0 left-0 h-full bg-slate-950 text-slate-400 w-64 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col items-center p-4">
          <Image
            className="p-4"
            src="/logo.png"
            width={110}
            height={75}
            alt="Picture of the author"
          />
          <a href="#home" className="py-2">
            Inicio
          </a>
          <a href="#products" className="py-2">
            Joyeria
          </a>
          <a href="#aboutUs" className="py-2">
            Nosotros
          </a>
          <a href="#contact" className="py-2">
            Contacto
          </a>
        </div>
      </div>

      {/* Overlay background when sidebar is open */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black opacity-50"
          onClick={() => setIsOpen(false)} // Cierra el sidebar cuando haces click fuera
        ></div>
      )}
    </nav>
  );
};

export default Navbar;
