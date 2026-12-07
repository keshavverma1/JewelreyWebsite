import React from "react";
import { FaFacebookF, FaWhatsapp } from "react-icons/fa";
import { Link } from "react-router-dom";

const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER;

const Facebook = () => {
  return (
    <main className="relative flex min-h-[80vh] w-full items-center justify-center overflow-hidden bg-[#fdf8ee] px-4 py-16">
      {/* Custom animations */}
      <style>{`
        @keyframes fbGradientShift {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes fbFloat {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50%      { transform: translateY(-14px) rotate(-3deg); }
        }
        @keyframes fbPulseRing {
          0%   { transform: scale(0.9); opacity: 0.6; }
          100% { transform: scale(1.7); opacity: 0; }
        }
        @keyframes fbFadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fbShimmer {
          0%   { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        @keyframes fbBlink {
          0%, 20%   { opacity: 0; }
          50%, 100% { opacity: 1; }
        }
        @keyframes fbIconPop {
          0%, 100% { transform: scale(1); }
          50%      { transform: scale(1.12); }
        }
        .fb-gradient {
          background: linear-gradient(45deg, #0a4fb8, #1877f2, #42a5f5, #1877f2, #0a4fb8);
          background-size: 300% 300%;
          animation: fbGradientShift 5s ease infinite;
        }
        .fb-text {
          background: linear-gradient(90deg, #0a4fb8, #1877f2, #42a5f5, #1877f2, #0a4fb8);
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: fbShimmer 4s linear infinite;
        }
        .fb-float   { animation: fbFloat 4s ease-in-out infinite; }
        .fb-ring    { animation: fbPulseRing 2.4s ease-out infinite; }
        .fb-ring-2  { animation: fbPulseRing 2.4s ease-out 1.2s infinite; }
        .fb-icon    { animation: fbIconPop 2s ease-in-out infinite; }
        .fb-up      { opacity: 0; animation: fbFadeUp 0.8s ease forwards; }
        .fb-dot-1   { animation: fbBlink 1.4s infinite 0s; }
        .fb-dot-2   { animation: fbBlink 1.4s infinite 0.25s; }
        .fb-dot-3   { animation: fbBlink 1.4s infinite 0.5s; }
        @media (prefers-reduced-motion: reduce) {
          .fb-gradient, .fb-text, .fb-float, .fb-ring, .fb-ring-2, .fb-icon, .fb-up,
          .fb-dot-1, .fb-dot-2, .fb-dot-3 { animation: none !important; opacity: 1; }
        }
      `}</style>

      {/* Soft background blobs */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#f1dfb8]/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#1877f2]/10 blur-3xl" />

      <section className="relative z-10 mx-auto flex max-w-xl flex-col items-center text-center">
        {/* Animated Facebook logo */}
        <div className="relative mb-10 grid h-32 w-32 place-items-center sm:h-36 sm:w-36">
          <span className="fb-gradient fb-ring absolute inset-0 rounded-full opacity-60" />
          <span className="fb-gradient fb-ring-2 absolute inset-0 rounded-full opacity-60" />
          <div className="fb-gradient fb-float relative grid h-full w-full place-items-center rounded-full shadow-2xl">
            <FaFacebookF className="fb-icon h-14 w-14 text-white sm:h-16 sm:w-16" />
          </div>
        </div>

        <p
          className="fb-up mb-3 text-[12px] font-medium uppercase tracking-[0.3em] text-[#8a5200]"
          style={{ animationDelay: "0.1s" }}
        >
          PK Jewellery on Facebook
        </p>

        <h1
          className="fb-up fb-text font-[Fraunces,serif] text-4xl font-normal [font-optical-sizing:auto] sm:text-5xl lg:text-6xl"
          style={{ animationDelay: "0.25s" }}
        >
          Coming Soon
          <span className="fb-dot-1">.</span>
          <span className="fb-dot-2">.</span>
          <span className="fb-dot-3">.</span>
        </h1>

        <p
          className="fb-up mt-5 max-w-md font-[Fraunces,serif] text-[15px] font-light text-gray-700 sm:text-base"
          style={{ animationDelay: "0.4s" }}
        >
          Our Facebook community is on its way. Soon you will find our latest
          designs, offers and updates right here.
        </p>

        <div
          className="fb-up mt-8 flex flex-col items-center gap-3 sm:flex-row"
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

export default Facebook;