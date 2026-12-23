import React from "react";
import HeroBg from "../../../assets/background.png";
import { Link } from "wouter";
import Image1 from "../../../assets/Image1.png";
import Image10 from "../../../assets/Image10.png";
import Image8 from "../../../assets/Image8.png";
import Image15 from "../../../assets/Image15.png";

const HeroSection = () => (
  <section className="min-h-screen bg-[#FAF7F2] w-full ">
    {/* Hero Background Image Section */}
    <section
      className="flex w-full min-h-[70vh] bg-cover bg-no-repeat overflow-hidden  "
      style={{ backgroundImage: `url(${HeroBg})` }}
    >
      <div className="flex items-center w-full p-4 sm:p-8  ">
        {/* Dark Overlay */}
        {/* <div className=""></div> */}

        {/* Hero Text */}
        <p className="pl-[100px] text-secondary-rose/30 text-center font-Roboto text-base text-[30px] md:text-4xl max-w-3xl leading-snug">
          I am an architect passionate about creating bold, intense, and modern
          designs that leave a lasting impression.
        </p>
      </div>
    </section>
    {/* Feature Collections Section */}
    <section className="flex justify-center items-stretch min-h-[450px] px-[30px] lg:px-[60px] py-10 bg-accent-yellow/60">
      <div className="flex flex-col lg:flex-row gap-6 mx-auto w-full ">
        {/* inspired quote part */}
        <div className="flex flex-col justify-center items-center sm:justify-center items-start  gap-3 xl:w-64 shrink-0 lg:pl-10">
          <h1 className="text-xl sm:text-2xl md:text-4xl text-gummetal font-serif font-bold text-left">
            Inspired
          </h1>
          <h1 className=" text-xl sm:text-2xl md:text-4xl text-gummetal font-serif font-bold text-left">
            from
          </h1>
          <h1 className=" text-xl sm:text-2xl md:text-4xl text-gummetal font-serif font-bold text-left">
            reality
          </h1>
          <p className="text-xs sm:text-sm text-[#6F756B] uppercase tracking-wider">
            passionate
          </p>
          <Link href="/projects">
            <button className="border-b-1 border-b-primary-pinkmist font-sans  text-secondary-rose font-bold text-base sm:text-lg px-6 sm:pl-0 py-3 sm:py-4 transition-all duration-300 hover:text-primary-pinkmist hover:scale-105 active:scale-95 cursor-pointer">
              View all projects
            </button>
          </Link>
        </div>

        {/* Cards wrapper */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full flex-1 items-stretch">
          {/* === Card 1 === */}
          <div className="flex flex-col w-full  overflow-hidden transition-transform duration-300 hover:-translate-y-1">
            <div className="w-full h-56 flex-1 bg-gray-100 overflow-hidden">
              <img
                src={Image1}
                alt="Architecture Art 1"
                className="w-full h-full object-cover block"
              />
            </div>
            <div className="p-4 pl-0 bg-accent-yellow/60 text-center sm:text-left">
              <p className="font-semibold  text-gummetal text-base sm:text-lg">
                New arts here
              </p>
              <p className="text-xs text-text-main mt-1">
                Creative Architecture
              </p>
            </div>
          </div>

          {/* === Card 2 === */}
          <div className="flex flex-col w-full  overflow-hidden transition-transform duration-300 hover:-translate-y-1">
            <div className="w-full h-56 flex-1 bg-gray-100 overflow-hidden">
              <img
                src={Image10}
                alt="Architecture Art 2"
                className="w-full h-full object-cover block"
              />
            </div>
            <div className="p-4 pl-0 bg-accent-yellow/60  text-center sm:text-left">
              <p className="font-semibold text-gummetal text-base sm:text-lg">
                New arts here
              </p>
              <p className="text-xs text-text-main mt-1">Modern Concepts</p>
            </div>
          </div>

          {/* === Card 3 === */}
          <div className="flex flex-col w-full  overflow-hidden transition-transform duration-300 hover:-translate-y-1">
            <div className="w-full h-56 flex-1 bg-gray-100 overflow-hidden">
              <img
                src={Image8}
                alt="Architecture Art 3"
                className="w-full h-full object-cover block"
              />
            </div>
            <div className="p-4 pl-0 bg-accent-yellow/60 text-center sm:text-left">
              <p className="font-semibold text-gummetal text-base sm:text-lg">
                New arts here
              </p>
              <p className="text-xs text-text-main mt-1">Studio Portfolio</p>
            </div>
          </div>

          {/* === Card 4 === */}
          <div className="flex flex-col w-full  overflow-hidden transition-transform duration-300 hover:-translate-y-1">
            <div className="w-full h-56 flex-1 bg-gray-100 overflow-hidden">
              <img
                src={Image15}
                alt="Architecture Art 4"
                className="w-full h-full object-cover block"
              />
            </div>
            <div className="p-4 pl-0 bg-accent-yellow/60 text-center sm:text-left">
              <p className="font-semibold text-gummetal text-base sm:text-lg">
                New arts here
              </p>
              <p className="text-xs text-text-main mt-1">Studio Portfolio</p>
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* #Welcome to section */}
    <section className="flex flex-col sm:flex-row justify-around items-center min-h-[300px] bg-primary-pinkmist px-[30px] sm:py-12 lg:px-[60px]  ">
      {/* container for logo  */}
      <div className="flex flex-col justify-center items-center lg:self-start  px-10 lg:px-1 ">
        {/* welcome     */}
        <h1 className="text-[54px] lg:text-[45px] font-Poppins font-extrabold text-center pt-[30px] text-[#E36A6A]">
          WELCOME
        </h1>
        <p className="text-[34px] lg:text-[30px] font-Poppins font-extrabold text-center text-[#E36A6A]">
          to
        </p>
        <h3 className="text-[40px] lg:text-[45px] font-Poppins font-extrabold text-secondary-rose">
          HAYKO DESIGNS
        </h3>
      </div>
      {/* container for para and some texts */}
      <div className="space-y-6 sm:space-y-8 flex flex-col justify-center items-center w-full max-w-4xl  py-6 px-4 sm:px-6 text-center">
        <p className="font-Roboto text-sm sm:text-base md:text-xl text-secondary-rose leading-relaxed tracking-wide">
          My work blends creativity, structure, and innovation to transform
          spaces into powerful visual experiences. Every project is designed
          with precision, emotion, and a unique architectural identity that
          stands out from the ordinary.
        </p>
        <div className="flex font-Poppins ">
          <p>
            One Lorem ipsum dolor sit amet, consectetur adipisicing elit. Hic,
            consequuntur.
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Culpa, hic.
          </p>
        </div>
      </div>
    </section>
    {/* Experience Stats Section */}
    <section className="px-4 py-6 sm:py-10 bg-accent-yellow/60">
      <div className="flex flex-wrap gap-4 sm:gap-12 md:gap-20 justify-center items-center text-center text-[15px] sm:text-sm md:text-xl font-poppins text-[#6F756B]">
        <p className="text-secondary-rose font-semibold">
          10+ Completed Projects
        </p>
        <p className="text-secondary-rose font-semibold">
          5 Years Experience 2026
        </p>
        <p className="text-secondary-rose font-semibold">Founded Studio</p>
      </div>
    </section>
    {/* Icons & Inspired Section */}
    <section className="flex flex-col lg:flex-row items-stretch w-full mx-auto px-4 sm:px-[60px] pt-10 sm:py-3 pb-1  md:py-10 min-h-[300px] bg-primary-pinkmist font-poppins">
      {/* container */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-8 w-full">
        {/* Left Side Title */}
        <div className=" pl-10 lg:w-[280px] xl:w-[320px] shrink-0">
          <p className="mb-3 text-xl sm:text-3xl text-secondary-rose">
            MY PROCESS
          </p>
          <h1 className="mb-1 font-serif text-xl sm:text-4xl text-gummetal">
            A Clear Process
          </h1>
          <h1 className="mb-1 font-serif  text-xl sm:text-4xl text-gummetal">
            Exceptional
          </h1>
          <h1 className=" font-serif  text-xl sm:text-4xl text-gummetal">
            Results.
          </h1>
        </div>
        {/* Right Side Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-gummetal/30 items-start w-full">
          {/* container 1 */}
          <div className="flex flex-col items-center text-center px-20 sm:px-15 py-8 sm:py-[10px]">
            <h3 className="text-base sm:text-lg font-bold mb-2 text-secondary-rose">
              Thoughtful design
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed text-gummetal">
              I blend creativity and functionality to craft spaces tailored to
              your vision.
            </p>
          </div>

          {/* container 2 */}
          <div className="flex flex-col items-center  text-center px-20 sm:px-15 py-8 sm:py-[10px] ">
            <h3 className="text-base sm:text-lg font-bold mb-2 text-secondary-rose">
              Smart Planning
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed text-gummetal">
              Every detail is carefully planned for efficiency and purpose.
            </p>
          </div>

          {/* container 3 */}
          <div className="flex flex-col items-center  text-center  px-20 sm:px-15 py-8 sm:py-[10px]">
            <h3 className="text-base sm:text-lg font-bold mb-2 text-secondary-rose">
              Timeless Spaces
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed text-gummetal">
              My designs are built to inspire today and remain relevant for
              generations.
            </p>
          </div>

          {/* container 4 */}
          <div className="flex flex-col items-center text-center  px-20 sm:px-15 py-8 sm:py-[10px]">
            <h3 className="text-base sm:text-lg font-bold mb-2 text-secondary-rose">
              Direct Partnership
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed text-gummetal">
              You work directly with me for dedicated, one-on-one attention.
            </p>
          </div>
        </div>
      </div>
    </section>
    <section>
      {/* wrapper */}
      <div className="flex flex-col lg:flex-row text-gummetal">
        {/* quotediv */}
        <div>
          Linea build Studio turned our vision into a home that feels both
          extraordinary and effortlessly ours. The process was inspiring from
          start to finish.
        </div>
        {/* anotherdiv */}
        <div>
          <h1>HAYKO</h1>
          <p>Califonia</p>
        </div>
      </div>
    </section>
  </section>
);

export default HeroSection;
