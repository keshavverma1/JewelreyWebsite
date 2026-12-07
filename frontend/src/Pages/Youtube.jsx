import React from "react";
import { FaYoutube, FaPlay, FaWhatsapp } from "react-icons/fa";
import { Link } from "react-router-dom";

const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER;

const Youtube = () => {
  return (
    <main className="relative flex min-h-[80vh] w-full items-center justify-center overflow-hidden bg-[#fdf8ee] px-4 py-16">
      {/* Custom animations */}
      <style>{`
        @keyframes ytGradientShift {
          0%   { background-position: 0% 50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes ytFloat {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50%      { transform: translateY(-14px) rotate(3deg); }
        }
        @keyframes ytPulseRing {
          0%   { transform: scale(0.9); opacity: 0.6; }
          100% { transform: scale(1.7); opacity: 0; }
        }
        @keyframes ytFadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes ytShimmer {
          0%   { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        @keyframes ytBlink {
          0%, 20%   { opacity: 0; }
          50%, 100% { opacity: 1; }
        }
        @keyframes ytPlayPulse {
          0%, 100% { transform: scale(1); }
          50%      { transform: scale(1.18); }
        }
        .yt-gradient {
          background: linear-gradient(45deg, #b00000, #ff0000, #ff4d4d, #ff0000, #b00000);
          background-size: 300% 300%;
          animation: ytGradientShift 5s ease infinite;
        }
        .yt-text {
          background: linear-gradient(90deg, #b00000, #ff0000, #ff4d4d, #ff0000, #b00000);
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: ytShimmer 4s linear infinite;
        }
        .yt-float   { animation: ytFloat 4s ease-in-out infinite; }
        .yt-ring    { animation: ytPulseRing 2.4s ease-out infinite; }
        .yt-ring-2  { animation: ytPulseRing 2.4s ease-out 1.2s infinite; }
        .yt-play    { animation: ytPlayPulse 1.6s ease-in-out infinite; }
        .yt-up      { opacity: 0; animation: ytFadeUp 0.8s ease forwards; }
        .yt-dot-1   { animation: ytBlink 1.4s infinite 0s; }
        .yt-dot-2   { animation: ytBlink 1.4s infinite 0.25s; }
        .yt-dot-3   { animation: ytBlink 1.4s infinite 0.5s; }
        @media (prefers-reduced-motion: reduce) {
          .yt-gradient, .yt-text, .yt-float, .yt-ring, .yt-ring-2, .yt-play, .yt-up,
          .yt-dot-1, .yt-dot-2, .yt-dot-3 { animation: none !important; opacity: 1; }
        }
      `}</style>

      {/* Soft background blobs */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#f1dfb8]/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#ff0000]/10 blur-3xl" />

      <section className="relative z-10 mx-auto flex max-w-xl flex-col items-center text-center">
        {/* Animated YouTube logo */}
        <div className="relative mb-10 grid h-28 w-40 place-items-center sm:h-32 sm:w-44">
          <span className="yt-gradient yt-ring absolute inset-0 rounded-[1.6rem] opacity-60" />
          <span className="yt-gradient yt-ring-2 absolute inset-0 rounded-[1.6rem] opacity-60" />
          <div className="yt-gradient yt-float relative grid h-full w-full place-items-center rounded-[1.6rem] shadow-2xl">
            <FaPlay className="yt-play ml-1 h-10 w-10 text-white sm:h-12 sm:w-12" />
          </div>
        </div>

        <p
          className="yt-up mb-3 text-[12px] font-medium uppercase tracking-[0.3em] text-[#8a5200]"
          style={{ animationDelay: "0.1s" }}
        >
          PK Jewellery on YouTube
        </p>

        <h1
          className="yt-up yt-text font-[Fraunces,serif] text-4xl font-normal [font-optical-sizing:auto] sm:text-5xl lg:text-6xl"
          style={{ animationDelay: "0.25s" }}
        >
          Coming Soon
          <span className="yt-dot-1">.</span>
          <span className="yt-dot-2">.</span>
          <span className="yt-dot-3">.</span>
        </h1>

        <p
          className="yt-up mt-5 max-w-md font-[Fraunces,serif] text-[15px] font-light text-gray-700 sm:text-base"
          style={{ animationDelay: "0.4s" }}
        >
          Our YouTube channel is on its way. Soon you will see our latest
          designs, jewellery showcases and behind-the-scenes videos right here.
        </p>

        <div
          className="yt-up mt-8 flex flex-col items-center gap-3 sm:flex-row"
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

export default Youtube;