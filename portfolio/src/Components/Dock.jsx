import React, { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { Sun, Moon } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { IoHome } from "react-icons/io5";

const RESUME_URL =
  "https://drive.google.com/file/d/1PjHB3pXZAXJk_TXN8VJuaCEpNxBDs_ha/view?usp=share_link";

const GmailIcon = () => (
  <svg viewBox="0 0 24 24" className="w-[54%] h-[54%]" aria-hidden="true">
    <path
      fill="#EA4335"
      d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"
    />
    <path
      fill="#4285F4"
      d="M0 5.457v13.909c0 .904.732 1.636 1.636 1.636h3.819V11.73L0 7.636z"
    />
    <path
      fill="#34A853"
      d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L24 7.636z"
    />
    <path
      fill="#FBBC04"
      d="M18.545 11.73V4.64l1.528-1.145C21.69 2.28 24 3.434 24 5.457v2.18z"
    />
    <path
      fill="#C5221F"
      d="M5.455 11.73V4.64L3.927 3.493C2.309 2.28 0 3.434 0 5.457v2.18z"
    />
  </svg>
);

const ResumeDocIcon = () => (
  <svg viewBox="0 0 24 24" className="w-[52%] h-[52%]" aria-hidden="true">
    <path
      fill="#3B82F6"
      d="M6 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6H6z"
    />
    <path fill="#BFDBFE" d="M14 2v6h6l-6-6z" />
    <rect x="8" y="11" width="5" height="1.6" rx="0.8" fill="#FFFFFF" />
    <rect x="8" y="14.5" width="8" height="1.6" rx="0.8" fill="#FFFFFF" />
    <rect x="8" y="18" width="8" height="1.6" rx="0.8" fill="#FFFFFF" />
  </svg>
);

function DockIcon({ item, mouseX, onThemeToggle, isLight }) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const sizeSync = useTransform(distance, [-140, 0, 140], [42, 66, 42]);
  const size = useSpring(sizeSync, {
    mass: 0.1,
    stiffness: 180,
    damping: 14,
  });

  const handleClick = (e) => {
    if (item.type === "scrollTop") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (item.type === "theme") {
      e.preventDefault();
      onThemeToggle();
    }
  };

  const iconContent =
    item.type === "theme" ? (
      isLight ? (
        <Moon className="w-[48%] h-[48%] text-white" />
      ) : (
        <Sun className="w-[48%] h-[48%] text-white" />
      )
    ) : (
      item.icon
    );

  return (
    <div className="relative flex flex-col items-center">
      {hovered && (
        <motion.span
          initial={{ opacity: 0, y: 6, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.15 }}
          className="absolute -top-10 px-2.5 py-1 rounded-md bg-[#1f1f23]/95 border border-white/10 text-white text-xs font-medium whitespace-nowrap shadow-lg pointer-events-none"
        >
          {item.type === "theme" ? (isLight ? "Dark Mode" : "Light Mode") : item.label}
        </motion.span>
      )}

      <motion.a
        ref={ref}
        href={item.href || "#"}
        target={item.external ? "_blank" : undefined}
        rel={item.external ? "noopener noreferrer" : undefined}
        onClick={handleClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-label={item.label}
        style={{ width: size, height: size }}
        whileTap={{ scale: 0.9 }}
        className="flex items-center justify-center rounded-full bg-[#222225] border border-white/10 shadow-lg cursor-pointer select-none"
      >
        {iconContent}
      </motion.a>
    </div>
  );
}

const dockItems = [
  {
    id: "home",
    label: "Home",
    type: "scrollTop",
    icon: <IoHome className="w-[48%] h-[48%] text-white" />,
  },
  { id: "divider", type: "divider" },
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/vishal050506",
    external: true,
    icon: <FaGithub className="w-[52%] h-[52%] text-white" />,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/vishal-verma-152553250/",
    external: true,
    icon: <FaLinkedin className="w-[52%] h-[52%] text-[#0A66C2]" />,
  },
  {
    id: "email",
    label: "Email",
    href: "mailto:vishal050506@gmail.com",
    icon: <GmailIcon />,
  },
  {
    id: "resume",
    label: "Resume",
    href: RESUME_URL,
    external: true,
    icon: <ResumeDocIcon />,
  },
  {
    id: "theme",
    label: "Theme",
    type: "theme",
  },
];

const Dock = () => {
  const mouseX = useMotionValue(Infinity);
  const [isLight, setIsLight] = useState(false);

  const toggleTheme = () => {
    setIsLight((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("light-mode", next);
      return next;
    });
  };

  return (
    <nav
      aria-label="Primary Dock Navigation"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50"
    >
        <div
          onMouseMove={(e) => mouseX.set(e.clientX)}
          onMouseLeave={() => mouseX.set(Infinity)}
          className="flex items-end gap-2.5 sm:gap-3 h-[60px] px-3.5 pb-2 rounded-full bg-[#121214]/90 backdrop-blur-xl border border-white/10 shadow-[0_14px_40px_rgba(0,0,0,0.85)]"
        >
          {dockItems.map((item) =>
            item.type === "divider" ? (
              <div
                key={item.id}
                className="w-px h-7 bg-white/15 mx-0.5 self-center shrink-0"
                aria-hidden="true"
              />
            ) : (
              <DockIcon
                key={item.id}
                item={item}
                mouseX={mouseX}
                onThemeToggle={toggleTheme}
                isLight={isLight}
              />
            )
          )}
      </div>
    </nav>
  );
};

export default Dock;
