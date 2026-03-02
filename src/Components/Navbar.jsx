import React from 'react'

const Navbar = () => {
  return (
    <>
      <header className ="fixed top-0 left-0 w-full z-50 bg-blue-800/70 border-b border-blue-200/15 shadow-md hover:bg-blue-900/30 hover:backdrop-blur-md hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition-all duration-300">
        <nav className="w-[1000px] mx-auto flex items-center justify-between py-4 px-6">
          <div className="text-3xl font-bold text-white tracking-tight">
            DENTACARE
          </div>
          <div className="flex items-center">
            <ul className="flex space-x-8">
              <li>
                <a
                  href="#"
                  className="text-white hover:text-blue-200 transition-all duration-300 ease-in-out hover:scale-105"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white hover:text-blue-200 transition-all duration-300 ease-in-out hover:scale-105"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white hover:text-blue-200 transition-all duration-300 ease-in-out hover:scale-105"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white hover:text-blue-200 transition-all duration-300 ease-in-out hover:scale-105"
                >
                  Doctors
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white hover:text-blue-200 transition-all duration-300 ease-in-out hover:scale-105"
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white hover:text-blue-200 transition-all duration-300 ease-in-out hover:scale-105"
                >
                  Contact
                </a>
              </li>
            </ul>
            <button className="ml-8 bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-500 transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg shadow-blue-500/30">
              {" "}
              Book Appointment
            </button>
          </div>
        </nav>
      </header>
    </>
  );
}

export default Navbar