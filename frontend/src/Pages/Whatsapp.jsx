import React, { useEffect, useRef, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { RiJewelryFill } from "react-icons/ri";
import {
  IoCheckmarkDone,
  IoChevronBack,
  IoCall,
  IoVideocam,
  IoAdd,
  IoMic,
  IoWifi,
  IoBatteryFull,
} from "react-icons/io5";
import { MdVerified } from "react-icons/md";

const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER;

/* from: "shop" = PK Jewellery (left, white) | "me" = customer (right, green) */
const CHAT = [
  { from: "shop", text: "Namaste! Welcome to PK Jewellery 🙏 How can we help you today?", time: "10:21" },
  { from: "me", text: "Hi! I received my ring yesterday. It looks even more beautiful than the photos 😍", time: "10:22" },
  { from: "shop", text: "Thank you so much! We are so happy you love it 💛", time: "10:22" },
  { from: "me", text: "The finishing is so neat and the shine is amazing. Everyone at the wedding asked where I got it from!", time: "10:23" },
  { from: "shop", text: "That is lovely to hear! Would you like to see our wedding collection?", time: "10:24" },
  { from: "me", text: "Yes please! Also, can you make a custom pendant for my mom?", time: "10:24" },
  { from: "shop", text: "Of course ✨ Share a reference photo and we will craft it just for you.", time: "10:25" },
  { from: "me", text: "Perfect. Best jewellery experience ever, 100% recommend 🙌", time: "10:26" },
];

function TypingBubble() {
  return (
    <div className="wa-msg flex justify-start">
      <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm bg-white px-4 py-3 shadow-sm">
        <span className="wa-dot h-1.5 w-1.5 rounded-full bg-gray-400" style={{ animationDelay: "0s" }} />
        <span className="wa-dot h-1.5 w-1.5 rounded-full bg-gray-400" style={{ animationDelay: "0.2s" }} />
        <span className="wa-dot h-1.5 w-1.5 rounded-full bg-gray-400" style={{ animationDelay: "0.4s" }} />
      </div>
    </div>
  );
}

function Bubble({ m }) {
  const mine = m.from === "me";
  return (
    <div className={`wa-msg flex ${mine ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[82%] rounded-2xl px-3 py-1.5 text-[13px] leading-[1.35] text-gray-900 shadow-sm ${
          mine ? "rounded-tr-sm bg-[#d9fdd3]" : "rounded-tl-sm bg-white"
        }`}
      >
        <span>{m.text}</span>
        <span className="ml-2 inline-flex translate-y-[3px] items-center gap-0.5 whitespace-nowrap text-[10px] text-gray-500">
          {m.time}
          {mine && <IoCheckmarkDone className="h-3.5 w-3.5 text-[#53bdeb]" />}
        </span>
      </div>
    </div>
  );
}

function IPhone() {
  const [count, setCount] = useState(0);
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef(null);

  /* Messages ek-ek karke aate hain, end par loop */
  useEffect(() => {
    let timer;
    const run = (i) => {
      if (i >= CHAT.length) {
        timer = setTimeout(() => {
          setCount(0);
          timer = setTimeout(() => run(0), 600);
        }, 3500);
        return;
      }
      const isShop = CHAT[i].from === "shop";
      if (isShop) setTyping(true);
      timer = setTimeout(
        () => {
          setTyping(false);
          setCount(i + 1);
          timer = setTimeout(() => run(i + 1), 800);
        },
        isShop ? 1500 : 1200
      );
    };
    run(0);
    return () => clearTimeout(timer);
  }, []);

  /* Auto scroll (sirf chat container, page nahi) */
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [count, typing]);

  return (
    <div className="wa-phone relative mx-auto w-[290px] rounded-[3rem] bg-gradient-to-b from-[#2b2b2e] to-[#0e0e10] p-[10px] shadow-[0_30px_70px_-15px_rgba(74,0,6,0.55)] sm:w-[315px]">
      {/* side buttons */}
      <span className="absolute -left-[3px] top-24 h-8 w-[3px] rounded-l bg-[#2b2b2e]" />
      <span className="absolute -left-[3px] top-36 h-14 w-[3px] rounded-l bg-[#2b2b2e]" />
      <span className="absolute -left-[3px] top-52 h-14 w-[3px] rounded-l bg-[#2b2b2e]" />
      <span className="absolute -right-[3px] top-40 h-20 w-[3px] rounded-r bg-[#2b2b2e]" />

      <div className="relative flex h-[590px] flex-col overflow-hidden rounded-[2.4rem] bg-[#efeae2] sm:h-[620px]">
        {/* Dynamic island */}
        <div className="absolute left-1/2 top-2 z-30 h-[22px] w-[84px] -translate-x-1/2 rounded-full bg-black" />

        {/* Status bar */}
        <div className="relative z-20 flex items-center justify-between bg-[#f6f6f6] px-6 pb-1 pt-[10px] text-[12px] font-semibold text-black">
          <span>9:41</span>
          <span className="flex items-center gap-1">
            <IoWifi className="h-3.5 w-3.5" />
            <IoBatteryFull className="h-4 w-4" />
          </span>
        </div>

        {/* WhatsApp header */}
        <div className="relative z-20 flex items-center gap-2 border-b border-black/5 bg-[#f6f6f6] px-2 pb-2 pt-3">
          <IoChevronBack className="h-6 w-6 shrink-0 text-[#007aff]" />
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#7a0a10] to-[#4a0006] text-[#fbe9c2]">
            <RiJewelryFill className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1 leading-tight">
            <p className="flex items-center gap-1 truncate text-[14px] font-semibold text-gray-900">
              PK Jewellery
              <MdVerified className="h-3.5 w-3.5 shrink-0 text-[#25D366]" />
            </p>
            <p className="text-[11px] text-gray-500">{typing ? "typing..." : "online"}</p>
          </div>
          <IoVideocam className="h-5 w-5 shrink-0 text-[#007aff]" />
          <IoCall className="mr-1 h-[18px] w-[18px] shrink-0 text-[#007aff]" />
        </div>

        {/* Chat area */}
        <div
          ref={scrollRef}
          className="wa-chat-bg relative flex-1 space-y-2 overflow-hidden px-3 py-3"
        >
          <div className="mx-auto w-fit rounded-lg bg-[#fff5c4] px-3 py-1 text-[10.5px] text-gray-600 shadow-sm">
            Today
          </div>
          {CHAT.slice(0, count).map((m, i) => (
            <Bubble key={`${count === 0 ? "r" : ""}${i}`} m={m} />
          ))}
          {typing && <TypingBubble />}
        </div>

        {/* Input bar */}
        <div className="relative z-20 flex items-center gap-2 bg-[#f6f6f6] px-3 pb-6 pt-2">
          <IoAdd className="h-6 w-6 shrink-0 text-[#007aff]" />
          <div className="flex-1 rounded-full border border-black/10 bg-white px-3 py-1.5 text-[13px] text-gray-400">
            Message
          </div>
          <IoMic className="h-5 w-5 shrink-0 text-[#007aff]" />
        </div>

        {/* Home indicator */}
        <span className="absolute bottom-2 left-1/2 z-30 h-1 w-28 -translate-x-1/2 rounded-full bg-black/80" />
      </div>
    </div>
  );
}

const Whatsapp = () => {
  return (
    <main className="relative w-full overflow-hidden bg-[#fdf8ee] px-4 py-14 sm:py-20">
      <style>{`
        @keyframes waMsgIn {
          from { opacity: 0; transform: translateY(10px) scale(0.92); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes waDot {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
          30%           { transform: translateY(-4px); opacity: 1; }
        }
        @keyframes waFloat {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-10px); }
        }
        @keyframes waFadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes waPulseRing {
          0%   { transform: scale(0.9); opacity: 0.6; }
          100% { transform: scale(1.7); opacity: 0; }
        }
        .wa-msg   { animation: waMsgIn 0.35s ease-out both; transform-origin: bottom; }
        .wa-dot   { animation: waDot 1.1s infinite; }
        .wa-phone { animation: waFloat 6s ease-in-out infinite; }
        .wa-up    { opacity: 0; animation: waFadeUp 0.8s ease forwards; }
        .wa-ring  { animation: waPulseRing 2.4s ease-out infinite; }
        .wa-ring-2{ animation: waPulseRing 2.4s ease-out 1.2s infinite; }
        .wa-chat-bg {
          background-color: #efeae2;
          background-image: radial-gradient(rgba(0,0,0,0.045) 1px, transparent 1px);
          background-size: 14px 14px;
        }
        @media (prefers-reduced-motion: reduce) {
          .wa-msg, .wa-dot, .wa-phone, .wa-up, .wa-ring, .wa-ring-2 { animation: none !important; opacity: 1; }
        }
      `}</style>

      {/* Soft background blobs */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#f1dfb8]/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#25D366]/15 blur-3xl" />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        {/* Left: text */}
        <section className="flex flex-col items-center text-center md:items-start md:text-left">
          <div className="relative mb-6 grid h-16 w-16 place-items-center">
            <span className="wa-ring absolute inset-0 rounded-full bg-[#25D366]/50" />
            <span className="wa-ring-2 absolute inset-0 rounded-full bg-[#25D366]/50" />
            <span className="relative grid h-full w-full place-items-center rounded-full bg-[#25D366] text-white shadow-lg">
              <FaWhatsapp className="h-8 w-8" />
            </span>
          </div>

          <p
            className="wa-up mb-3 text-[12px] font-medium uppercase tracking-[0.3em] text-[#8a5200]"
            style={{ animationDelay: "0.1s" }}
          >
            PK Jewellery on WhatsApp
          </p>

          <h1
            className="wa-up font-[Fraunces,serif] text-3xl font-normal text-gray-900 [font-optical-sizing:auto] sm:text-4xl lg:text-5xl"
            style={{ animationDelay: "0.25s" }}
          >
            Chat With Us, <span className="text-[#7a0a10]">Love What You See</span>
          </h1>

          <p
            className="wa-up mt-5 max-w-md font-[Fraunces,serif] text-[15px] font-light text-gray-700 sm:text-base"
            style={{ animationDelay: "0.4s" }}
          >
            Get prices, weight, sizing and availability in minutes. Share a
            reference photo and we will craft a custom piece made just for you.
          </p>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              "Hello PK Jewellery, I would like to know more about your collection."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="wa-up mt-8 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-8 py-3 text-[15px] font-medium text-white transition hover:bg-[#128C7E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
            style={{ animationDelay: "0.55s" }}
          >
            <FaWhatsapp className="h-5 w-5" />
            Start a Chat
          </a>
        </section>

        {/* Right: iPhone */}
        <IPhone />
      </div>
    </main>
  );
};

export default Whatsapp;