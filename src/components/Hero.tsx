import { useEffect, useRef } from "react";
import { gsap } from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger"; // Unused in this file currently

const Hero = () => {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const glitchRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(textRef.current, {
        y: 100,
        opacity: 0,
        duration: 1.5,
        ease: "power4.out",
        delay: 0.5,
      });

      gsap.to(glitchRef.current, {
        opacity: 0.5,
        repeat: -1,
        yoyo: true,
        duration: 0.1,
        ease: "steps(2)",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-prophet-dark"
    >
      {/* Background Grid - CSS Only for performance */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_70%)] pointer-events-none"></div>

      {/* Abstract Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-prophet-purple/20 rounded-full blur-[120px] animate-pulse"></div>

      <div className="relative z-10 text-center px-4">
        <h2 className="text-prophet-cyan font-code text-sm md:text-lg mb-4 tracking-[0.3em] uppercase opacity-80">
          // Protocol Initiated v.2.0.26
        </h2>

        <h1
          ref={textRef}
          className="text-5xl md:text-8xl lg:text-9xl font-black mb-6 leading-tight"
        >
          THE{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-prophet-purple via-prophet-glitch to-prophet-cyan animate-gradient-x">
            ORACLE
          </span>
          <br />
          OF MEMES
        </h1>

        <p className="text-gray-400 font-code max-w-2xl mx-auto text-sm md:text-xl mb-10 leading-relaxed">
          Stop gambling. Start predicting. <br />
          The first AI-powered neural network that identifies viral patterns
          before the pump.
        </p>

        <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
          <button className="group relative px-8 py-4 bg-prophet-cyan text-black font-bold text-lg overflow-hidden transition-all hover:bg-white clip-path-polygon">
            <span className="relative z-10">INITIALIZE SYSTEM</span>
            <div className="absolute top-0 left-0 w-full h-full bg-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
          </button>

          <button className="px-8 py-4 border border-prophet-purple text-prophet-purple hover:bg-prophet-purple/10 font-bold text-lg clip-path-polygon transition-all">
            READ WHITEPAPER
          </button>
        </div>
      </div>

      {/* Hero Footer Data */}
      <div className="absolute bottom-10 left-0 w-full px-10 flex justify-between text-xs font-code text-white/30 uppercase">
        <div>System Status: ONLINE</div>
        <div className="hidden md:block">Latency: 12ms</div>
        <div>
          <span className="animate-pulse text-green-500">●</span> Live Feed
        </div>
      </div>
    </section>
  );
};

export default Hero;
