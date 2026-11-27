import React, { useState } from "react";
import { Typewriter } from "react-simple-typewriter";
import { Copy, Check } from "lucide-react";

const Hero = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("vishal050506@gmail.com");
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2500);
  };

  return (
    <div className="text-center flex flex-col gap-4 md:gap-0 mt-36 sm:mt-40 md:mt-45 px-4">
      {/* Live Availability Status Pill */}
      <div className="flex justify-center mb-4 sm:mb-6">
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm font-medium shadow-[0_0_20px_rgba(16,185,129,0.15)] backdrop-blur-sm">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span>Available for Full-Stack &amp; AI Roles</span>
        </div>
      </div>

      <h1 className="text-[36px] sm:text-4xl md:text-[72px] font-bold leading-tight tracking-tight mb-4">
        <span className="text-gray-300 overflow-y-hidden bg-transparent block my-0">
          Big ideas
        </span>
        <span className="text-gray-300 bg-transparent overflow-y-hidden block my-0">
          Deserve Big Time
        </span>
        <span className="text-blue-500 inline-block min-h-[1.2em] overflow-y-hidden min-w-[100px] my-0">
          <Typewriter
            words={[
              "Crafting Code",
              "Writing Logic",
              "Debugging Dreams",
              "Optimizing UX",
              "Creating Impact",
            ]}
            loop={5}
            cursor
            cursorStyle="_"
            typeSpeed={70}
            deleteSpeed={50}
            delaySpeed={1000}
          />
        </span>
      </h1>

      <p className="text-[1.3rem] md:text-xl text-gray-500 mb-0 md:mb-8 max-w-[280px] sm:max-w-lg md:max-w-2xl mx-auto">
        Transforming bold ideas into scalable web and mobile apps—crafted with
        precision and built to perform.
      </p>

      {/* Interactive Action Buttons */}
      <div className="w-full flex flex-wrap justify-center items-center gap-4 mt-6">
        <div className="tag-box">
          <div className="tag">
            <a href="#contact">Let's talk</a>
          </div>
        </div>

        <button
          onClick={handleCopyEmail}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141416] hover:bg-[#1f1f23] text-gray-300 hover:text-white border border-gray-800 hover:border-gray-600 text-sm font-medium transition-all duration-200 cursor-pointer shadow-md hover:shadow-lg active:scale-95"
          title="Click to copy vishal050506@gmail.com"
        >
          {copied ? (
            <>
              <Check size={16} className="text-emerald-400" />
              <span className="text-emerald-400 font-semibold">Email Copied!</span>
            </>
          ) : (
            <>
              <Copy size={16} className="text-gray-400" />
              <span>Copy Email</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default Hero;
