import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { FiArrowLeft, FiHome } from "react-icons/fi";

const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER;

const waHelp = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hello PK Jewellery, I couldn't find the page I was looking for. Can you help me?",
)}`;

const QUICK_LINKS = [
  { label: "All Jewellery", href: "/category/all-jewellery" },
  { label: "Mens Ring", href: "/category/mens-ring" },
  { label: "Ladies Ring", href: "/category/ladies-ring" },
  { label: "Pendant", href: "/category/pendant" },
  { label: "Wedding", href: "/category/wedding" },
];

/* "0" ki jagah ring: gold band + diamond */
const RingZero = ({ className = "" }) => (
  <svg viewBox="0 0 120 150" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="pkGold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#f3d98b" />
        <stop offset="50%" stopColor="#b8760a" />
        <stop offset="100%" stopColor="#e0b252" />
      </linearGradient>
      <linearGradient id="pkGem" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="100%" stopColor="#f1dfb8" />
      </linearGradient>
    </defs>
    {/* band */}
    <ellipse
      cx="60"
      cy="92"
      rx="42"
      ry="46"
      fill="none"
      stroke="url(#pkGold)"
      strokeWidth="10"
    />
    <ellipse
      cx="60"
      cy="92"
      rx="42"
      ry="46"
      fill="none"
      stroke="#fff"
      strokeOpacity=".35"
      strokeWidth="2"
      transform="translate(-2 -2)"
    />
    {/* diamond */}
    <g className="pk-gem">
      <path d="M44 14h32l14 18-30 30-30-30z" fill="url(#pkGem)" stroke="#b8760a" strokeWidth="2.5" strokeLinejoin="round" />
      <path
        d="M30 32h60M44 14l8 18 8 30 8-30 8-18M52 32l8 30 8-30"
        fill="none"
        stroke="#b8760a"
        strokeWidth="1.6"
        strokeLinejoin="round"
        strokeOpacity=".8"
      />
    </g>
  </svg>
);

const Sparkle = ({ className = "", delay = "0s" }) => (
  <svg
    viewBox="0 0 24 24"
    className={`pk-twinkle absolute ${className}`}
    style={{ animationDelay: delay }}
    aria-hidden="true"
  >
    <path d="M12 0l2.4 9.6L24 12l-9.6 2.4L12 24l-2.4-9.6L0 12l9.6-2.4z" fill="#b8760a" />
  </svg>
);

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <main className="relative flex min-h-[80vh] w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#fdf8ee] via-[#fbf1dc] to-[#fdf8ee] px-4 py-14 sm:py-20">
      <style>{`
        @keyframes pkFloat { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-10px) } }
        @keyframes pkTwinkle { 0%,100% { opacity:.15; transform: scale(.6) rotate(0deg) } 50% { opacity:.9; transform: scale(1) rotate(25deg) } }
        @keyframes pkGlint { 0%,100% { filter: drop-shadow(0 0 0 rgba(184,118,10,0)) } 50% { filter: drop-shadow(0 0 8px rgba(224,178,82,.9)) } }
        @keyframes pkRise { from { opacity:0; transform: translateY(14px) } to { opacity:1; transform: translateY(0) } }
        .pk-float { animation: pkFloat 4.5s ease-in-out infinite }
        .pk-twinkle { animation: pkTwinkle 3.2s ease-in-out infinite }
        .pk-gem { animation: pkGlint 3.2s ease-in-out infinite }
        .pk-rise { animation: pkRise .8s ease-out both }
        @media (prefers-reduced-motion: reduce) {
          .pk-float, .pk-twinkle, .pk-gem, .pk-rise { animation: none !important }
        }
      `}</style>

      {/* background glow + sparkles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e0b252]/25 blur-3xl sm:h-96 sm:w-96"
      />
      <Sparkle className="left-[12%] top-[18%] h-4 w-4 sm:h-5 sm:w-5" delay="0s" />
      <Sparkle className="right-[14%] top-[26%] h-3 w-3 sm:h-4 sm:w-4" delay="1.1s" />
      <Sparkle className="left-[20%] bottom-[22%] h-3 w-3 sm:h-4 sm:w-4" delay="2s" />
      <Sparkle className="right-[22%] bottom-[18%] h-4 w-4 sm:h-5 sm:w-5" delay=".6s" />

      <section className="relative z-10 mx-auto max-w-2xl text-center">
        {/* 4 [ring] 4 */}
        <div
          className="pk-rise flex items-end justify-center gap-1 sm:gap-3"
          role="img"
          aria-label="404"
        >
          <span className="font-[Fraunces,serif] text-[6.5rem] font-light leading-none text-[#7a0a10] [font-optical-sizing:auto] sm:text-[11rem]">
            4
          </span>
          <RingZero className="pk-float -mb-1 h-[7.5rem] w-auto sm:-mb-2 sm:h-[12.5rem]" />
          <span className="font-[Fraunces,serif] text-[6.5rem] font-light leading-none text-[#7a0a10] [font-optical-sizing:auto] sm:text-[11rem]">
            4
          </span>
        </div>

        <p
          className="pk-rise mt-4 text-[12px] font-medium uppercase tracking-[0.3em] text-[#b8760a] sm:text-[13px]"
          style={{ animationDelay: ".1s" }}
        >
          ✦ Page not found ✦
        </p>

        <h1
          className="pk-rise mt-3 font-[Fraunces,serif] text-2xl font-normal text-gray-900 [font-optical-sizing:auto] sm:text-4xl"
          style={{ animationDelay: ".2s" }}
        >
          This piece seems to be missing
        </h1>

        <p
          className="pk-rise mx-auto mt-3 max-w-md font-[Fraunces,serif] text-[15px] font-light leading-relaxed text-gray-600 sm:text-base"
          style={{ animationDelay: ".3s" }}
        >
          The page you are looking for has moved or does not exist. Let us help
          you find something just as precious.
        </p>

        {/* actions */}
        <div
          className="pk-rise mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
          style={{ animationDelay: ".4s" }}
        >
          <Link
            to="/"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#7a0a10] px-8 py-3 text-[15px] font-medium text-[#fbe9c2] transition hover:bg-[#4a0006] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b8760a] focus-visible:ring-offset-2 sm:w-auto"
          >
            <FiHome className="h-4 w-4" />
            Back to Home
          </Link>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#7a0a10] px-8 py-3 text-[15px] font-medium text-[#7a0a10] transition hover:bg-[#7a0a10] hover:text-[#fbe9c2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b8760a] focus-visible:ring-offset-2 sm:w-auto"
          >
            <FiArrowLeft className="h-4 w-4" />
            Go Back
          </button>
        </div>

        {/* quick links */}
        <div
          className="pk-rise mt-10"
          style={{ animationDelay: ".5s" }}
        >
          <p className="text-[12px] uppercase tracking-[0.2em] text-gray-500">
            Or explore our collections
          </p>
          <ul className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {QUICK_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  to={l.href}
                  className="inline-block rounded-full border border-[#e4d8c0] bg-white px-4 py-2 text-[13.5px] text-neutral-700 shadow-sm transition hover:border-[#b8760a] hover:bg-[#fbf1dc] hover:text-[#8a5200] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b8760a]"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* whatsapp help */}
        <a
          href={waHelp}
          target="_blank"
          rel="noopener noreferrer"
          className="pk-rise mt-8 inline-flex items-center gap-2 text-[14px] font-medium text-[#128C7E] underline-offset-4 transition hover:underline"
          style={{ animationDelay: ".6s" }}
        >
          <FaWhatsapp className="h-5 w-5" />
          Need help? Chat with us on WhatsApp
        </a>
      </section>
    </main>
  );
};

export default NotFound;
