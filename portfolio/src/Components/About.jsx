import React from "react";
import { ArrowUpRight, Phone } from "lucide-react";
import { assets } from "../assets/assets";

const AboutMe = () => {
  return (
    <section
      id="about"
      className="w-full bg-black py-12 sm:py-16 md:py-20 px-2 sm:px-6 md:px-12 text-white"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-12">
        {/* LEFT TEXT SECTION */}
        <div className="flex-1 w-full space-y-5">
          {/* Live Immediate Joiner Status Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/50 border border-emerald-500/25 text-emerald-400 text-xs font-medium tracking-wide">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>Immediate Joiner • Full-Stack &amp; AI Roles</span>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-400 mb-2">
              About Me
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              More about <em className="italic text-gray-500 font-normal">myself</em>
            </h2>
          </div>

          {/* Mobile Image Preview (compact, above text on small screens) */}
          <div className="block md:hidden w-full">
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/10 shadow-xl">
              <img
                src={assets.about_laptop}
                alt="Vishal MacBook setup"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute bottom-3 left-3 flex items-center gap-2">
                <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-gray-200">
                  2+ Years Exp • Immediate Joiner
                </span>
              </div>
            </div>
          </div>

          {/* Scannable Bio */}
          <div className="space-y-3.5 text-[15px] sm:text-base md:text-lg text-gray-400 leading-relaxed">
            <p>
              I&apos;m <strong className="text-white">Vishal</strong>, a Full-Stack
              Developer with 2+ years of experience building scalable web apps using{" "}
              <span className="text-white font-medium">
                React.js, Next.js, Node.js, Express.js, and MongoDB
              </span>
              .
            </p>
            <p>
              Skilled in REST APIs, JWT auth,{" "}
              <span className="text-white font-medium">Redis caching</span>, and{" "}
              <span className="text-white font-medium">BullMQ</span> background jobs.
              I also build AI solutions with{" "}
              <span className="text-white font-medium">
                RAG pipelines, Vector DBs, and OpenAI
              </span>
              , plus cross-platform mobile apps in React Native.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-sm font-semibold shadow-lg shadow-blue-600/25 transition-all duration-200 active:scale-95"
            >
              <span>Let&apos;s talk</span>
              <ArrowUpRight size={17} />
            </a>

            <a
              href="tel:+918930565646"
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-[#141416] hover:bg-[#1e1e22] text-gray-200 hover:text-white border border-white/15 hover:border-blue-500/50 text-sm font-medium transition-all duration-200 shadow-md active:scale-95"
              title="Call +91 8930565646"
            >
              <Phone size={15} className="text-blue-400" />
              <span>+91 8930565646</span>
            </a>
          </div>
        </div>

        {/* RIGHT DESKTOP PREVIEW */}
        <div className="hidden md:block flex-1 w-full">
          <div className="relative aspect-video rounded-3xl overflow-hidden border border-gray-800 shadow-2xl group">
            <img
              src={assets.about_laptop}
              alt="Vishal MacBook setup"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4">
              <span className="text-xs font-medium px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-gray-200">
                2+ Years Exp • Immediate Joiner
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
