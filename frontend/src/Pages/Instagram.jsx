import React from "react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { Link } from "react-router-dom";

const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER;

const Instagram = () => {
  return (
    <main className="relative flex min-h-[80vh] w-full items-center justify-center overflow-hidden bg-[#fdf8ee] px-4 py-16">
      {/* Custom animations */}
      <style>{`
        @keyframes igGradientShift {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes igFloat {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50%      { transform: translateY(-14px) rotate(3deg); }
        }
        @keyframes igPulseRing {
          0%   { transform: scale(0.9); opacity: 0.6; }
          100% { transform: scale(1.7); opacity: 0; }
        }
        @keyframes igFadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes igShimmer {
          0%   { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        @keyframes igBlink {
          0%, 20%   { opacity: 0; }
          50%, 100% { opacity: 1; }
        }
        .ig-gradient {
          background: linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888, #833ab4, #f09433);
          background-size: 300% 300%;
          animation: igGradientShift 5s ease infinite;
        }
        .ig-text {
          background: linear-gradient(90deg, #f09433, #dc2743, #bc1888, #833ab4, #f09433);
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: igShimmer 4s linear infinite;
        }
        .ig-float   { animation: igFloat 4s ease-in-out infinite; }
        .ig-ring    { animation: igPulseRing 2.4s ease-out infinite; }
        .ig-ring-2  { animation: igPulseRing 2.4s ease-out 1.2s infinite; }
        .ig-up      { opacity: 0; animation: igFadeUp 0.8s ease forwards; }
        .ig-dot-1   { animation: igBlink 1.4s infinite 0s; }
        .ig-dot-2   { animation: igBlink 1.4s infinite 0.25s; }
        .ig-dot-3   { animation: igBlink 1.4s infinite 0.5s; }
        @media (prefers-reduced-motion: reduce) {
          .ig-gradient, .ig-text, .ig-float, .ig-ring, .ig-ring-2, .ig-up,
          .ig-dot-1, .ig-dot-2, .ig-dot-3 { animation: none !important; opacity: 1; }
        }
      `}</style>

      {/* Soft background blobs */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#f1dfb8]/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#7a0a10]/10 blur-3xl" />

      <section className="relative z-10 mx-auto flex max-w-xl flex-col items-center text-center">
        {/* Animated Instagram logo */}
        <div className="relative mb-10 grid h-32 w-32 place-items-center sm:h-36 sm:w-36">
          <span className="ig-gradient ig-ring absolute inset-0 rounded-[2rem] opacity-60" />
          <span className="ig-gradient ig-ring-2 absolute inset-0 rounded-[2rem] opacity-60" />
          <div className="ig-gradient ig-float relative grid h-full w-full place-items-center rounded-[2rem] shadow-2xl">
            <FaInstagram className="h-16 w-16 text-white sm:h-20 sm:w-20" />
          </div>
        </div>

        <p
          className="ig-up mb-3 text-[12px] font-medium uppercase tracking-[0.3em] text-[#8a5200]"
          style={{ animationDelay: "0.1s" }}
        >
          PK Jewellery on Instagram
        </p>

        <h1
          className="ig-up ig-text font-[Fraunces,serif] text-4xl font-normal [font-optical-sizing:auto] sm:text-5xl lg:text-6xl"
          style={{ animationDelay: "0.25s" }}
        >
          Coming Soon
          <span className="ig-dot-1">.</span>
          <span className="ig-dot-2">.</span>
          <span className="ig-dot-3">.</span>
        </h1>

        <p
          className="ig-up mt-5 max-w-md font-[Fraunces,serif] text-[15px] font-light text-gray-700 sm:text-base"
          style={{ animationDelay: "0.4s" }}
        >
          We are preparing something beautiful. Our Instagram gallery of latest
          designs and behind-the-scenes moments will be live very soon.
        </p>

        <div
          className="ig-up mt-8 flex flex-col items-center gap-3 sm:flex-row"
          style={{ animationDelay: "0.55s" }}
        >
          <Link
            to="/"
            className="rounded-full border border-[#7a0a10] px-8 py-3 text-[15px] font-medium text-[#7a0a10] transition hover:bg-[#7a0a10] hover:text-[#fbe9c2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b8760a] focus-visible:ring-offset-2"
          >
            Back to Home
          </Link>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              "Hello PK Jewellery, I would like to know more about your collection."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-8 py-3 text-[15px] font-medium text-white transition hover:bg-[#128C7E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
          >
            <FaWhatsapp className="h-5 w-5" />
            Chat on WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
};

export default Instagram;