import React, { useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import "remixicon/fonts/remixicon.css";

const App = () => {
  const [showContent, setShowContent] = useState(false);

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.to(".vi-mask-group", {
      rotate: 10,
      duration: 2,
      ease: "Power4.easeInOut",
      transformOrigin: "50% 50%",
    }).to(".vi-mask-group", {
      scale: 10,
      duration: 2,
      delay: -1.8,
      ease: "Expo.easeInOut",
      transformOrigin: "50% 50%",
      opacity: 0,
      onUpdate: function () {
        if (this.progress() >= 0.9) {
          document.querySelector(".svg").remove();
          setShowContent(true);
          this.kill();
        }
      },
    });
  });

  useGSAP(() => {
    if (!showContent) return;

    gsap.to(".main", {
      rotate: 0,
      scale: 1,
      duration: 2,
      delay: "-1",
      ease: "Expo.easeInOut",
    });

    gsap.to(".sky", {
      rotate: 0,
      scale: 1.1,
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeInOut",
    });

    gsap.to(".bg", {
      rotate: 0,
      scale: 1.1,
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeInOut",
    });

    gsap.to(".character", {
      rotate: 0,
      scale: 1,
      bottom: "-20%",
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeInOut",
    });

    gsap.to(".text", {
      rotate: 0,
      scale: 1,
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeInOut",
    });

    const main = document.querySelector(".main");

    main?.addEventListener("mousemove", function (e) {
      const xMove = (e.clientX / window.innerWidth - 0.5) * 40;
      gsap.to(".imagesdiv .text", {
        x: `${xMove * 0.4}%`,
      });
      gsap.to(".sky", {
        x: xMove,
      });
      gsap.to(".bg", {
        x: xMove * 1.5,
      });
    });
  }, [showContent]);

  return (
    <>
      <div className="svg flex items-center justify-center fixed top-0 left-0 z-2 w-full h-screen overflow-hidden bg-black">
        <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
          <defs>
            <mask id="viMask">
              <rect width="100%" height="100%" fill="black" />
              <g className="vi-mask-group">
                <text
                  x="50%"
                  y="50%"
                  fontSize="250"
                  fill="white"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontFamily="Arial Black"
                >
                  VI
                </text>
              </g>
            </mask>
          </defs>
          <image
            href="./bg.png"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid slice"
            mask="url(#viMask)"
          />
        </svg>
      </div>
      {showContent && (
        <div className="main w-full rotate-[-10deg] scale-[1.7]">
          {/* page 1 */}
          <div className="landing w-full h-screen overflow-hidden relative bg-black">
            {/* navbar div */}
            <div className="navbar absolute flex w-full px-10 py-10 z-10">
              <div className="logo flex gap-2 items-center ">
                <div className="lines flex flex-col gap-1">
                  <div className="line w-8 h-1.5 bg-white"></div>
                  <div className="line w-8 h-1.5 bg-white"></div>
                  <div className="line w-5 h-1.5 bg-white"></div>
                </div>
                <h3 className="text-white text-3xl border border-white rounded-sm px-2 py-0.2">
                  R
                </h3>
              </div>
              {/* <h3 className="cntrTxt absolute text-white text-6xl left-1/2 translate-x-1/2">
                VI
              </h3> */}
            </div>

            {/* welcome div */}
            <div className="welcome z-10 absolute flex flex-col gap-4 right-0 mr-5 mt-8 px-4 py-4 bg-white h-60 w-50 rounded-sm">
              <h3 className="text-3xl text-pink-400 ">WELCOME TO LEONIDA</h3>
              <p className="text-xs font-sans ">
                Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                Dolores, vitae! Lorem ipsum dolor sit amet consectetur,
                adipisicing elit.
              </p>
              <img
                className="scale-20 absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 "
                src="./Rx.png"
                alt=""
              />
            </div>

            {/* images div */}
            <div className="imagesdiv overflow-hidden relative w-full h-screen">
              <img
                className="sky scale-[1.5] rotate-[-20deg] absolute top-0 left-0 w-full h-full object-cover"
                src="./sky.png"
                alt=""
              />
              <img
                className="bg scale-[1.8] rotate-[-3deg] absolute top-0  left-0 w-full h-full object-cover"
                src="./bg.png"
                alt=""
              />
              {/* text */}
              <div className="text flex flex-col gap-2 absolute top-8 left-1/2 -translate-x-1/2  scale-[1.4] rotate-[-10deg] text-white">
                <h1 className="text-9xl font-extrabold -ml-10">grand</h1>
                <h1 className="text-9xl font-extrabold ml-10">theft</h1>
                <h1 className="text-9xl font-extrabold -ml-10">auto</h1>
              </div>
              <img
                className="character absolute -bottom-[150%] left-0 -translate-x-1 scale-83 rotate-[-20deg]"
                src="./character.png"
                alt=""
              />
            </div>

            {/* bottom div */}
            <div className="btmbar absolute w-full bottom-0 left-0 px-10 py-13 bg-linear-to-t from-black to-transparent">
              <div className="flex gap-4 items-center text-white">
                <i className="ri-arrow-down-circle-line text-2xl"></i>
                <h3 className="font-sans text-xl">Scroll Down</h3>
              </div>
              <img
                className="absolute h-16.25 top-1/2 left-1/2 -translate-y-1/2  -translate-x-1/2"
                src="./ps5.png"
                alt=""
              />
            </div>
          </div>

          {/* page 2 */}
          <div className="w-full h-screen flex items-center justify-center bg-black relative">
            <div className="cntnr flex h-[80%] w-full ">
              <div className="leftImage  w-1/2">
                <img
                  className="absolute bottom-0 left-0 w-2xl h-auto "
                  src="./jason.png"
                  alt=""
                />
              </div>
              <div className="rightContent w-1/2 flex flex-col text-white">
                <img
                  className="w-32 h-auto ml-50 mb-20"
                  src="./gta.png"
                  alt=""
                />
                <div className="flex flex-col">
                  <h1 className="text-7xl mb-10">BIENVENUE À LEONIDA</h1>
                  <p className="font-sans text-gray-300 w-2/3 mb-4">
                    Grand Theft Auto VI is set in the state of Leonida, home to
                    the neon-lit streets of Vice City and more. This opus, the
                    largest and most immersive in the Grand Theft Auto series to
                    date, will be available in 2026 Playstation 5 and Xbox
                    Series X|S.
                  </p>
                  <p className="font-sans text-gray-300 w-2/3">
                    Get the latest game announcements, updates on special events
                    and offers, and much more from Rockstar Games.
                  </p>
                </div>
                <button className="bg-yellow-500 text-3xl text-black px-3 py-3 w-70 rounded-sm cursor-pointer mt-10">
                  Wishlist Now
                </button>
                {/* <h3 className="text-white text-4xl border border-white rounded-sm px-2 py-0.2">
                  18
                </h3> */}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default App;
