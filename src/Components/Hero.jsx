import React from 'react'

const Hero = () => {
  return (
    <>
      <section className=" bg-[url('/src/assets/Images/dental2.jpg')] pt-20 pb-20 bg-cover bg-center bg-no-repeat relative">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/60 to-black/50"></div>
        <div className="w-[1000px] mx-auto px-6 relative z-10">
          <div className="w-[700px] text-white">
            <h1 className="text-5xl font-extrabold leading-tight tracking-tight drop-shadow-md">
              Modern Dentistry in a Calm Environment
            </h1>
            <p className="mt-4 text-lg text-gray-200">
              A small river named Duden flows by their place, providing a serene
              backdrop for your dental care.
            </p>
            <button className="mt-8 bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-8 py-3 rounded-full hover:from-indigo-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg">
              Make an Appointment
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero