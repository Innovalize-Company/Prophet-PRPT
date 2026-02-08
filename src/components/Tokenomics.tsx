import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { TrendingUp, Lock } from "lucide-react";

const Tokenomics = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const stats = [
    {
      label: "Total Supply",
      value: "1,000,000,000",
      icon: TrendingUp,
      color: "text-prophet-cyan",
    },
    {
      label: "Liquidity Locked",
      value: "100%",
      icon: Lock,
      color: "text-green-500",
    },
    {
      label: "Tax",
      value: "0/0",
      icon: TrendingUp, // Reusing icon as placeholder since PieChart was removed
      color: "text-prophet-purple",
    },
  ];

  return (
    <section id="tokenomics" ref={ref} className="py-32 bg-black relative">
      {/* Background Noise Texture */}
      <div className="absolute inset-0 opacity-20 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20 animate-on-scroll">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 font-orbitron">
            THE <span className="text-prophet-purple">OFFERING</span>
          </h2>
          <p className="text-gray-400 font-code">
            // Supply distribution protocol.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={isInView ? { scale: 1, opacity: 1 } : {}}
              transition={{ delay: i * 0.2, type: "spring" }}
              className="bg-prophet-dark/50 backdrop-blur-md border border-white/10 p-8 rounded-2xl flex flex-col items-center justify-center hover:border-prophet-cyan/50 transition-colors"
            >
              <stat.icon className={`w-12 h-12 ${stat.color} mb-4`} />
              <div className="text-3xl font-bold mb-2">{stat.value}</div>
              <div className="text-sm text-gray-500 font-code uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Visual Chart Representation */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-12">
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            <svg
              viewBox="0 0 100 100"
              className="w-full h-full drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]"
              shapeRendering="geometricPrecision"
            >
              <defs>
                <linearGradient
                  id="cyber-gradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#06b6d4" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>

              {/* Background Tracks */}
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="#111"
                strokeWidth="1"
              />
              <circle
                cx="50"
                cy="50"
                r="35"
                fill="none"
                stroke="#111"
                strokeWidth="1"
              />
              <circle
                cx="50"
                cy="50"
                r="25"
                fill="none"
                stroke="#111"
                strokeWidth="1"
              />

              {/* Dynamic Data Rings (Animated) */}
              {/* Ring 1: Liquidity (70%) - Outer Cyan */}
              <motion.circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="#06b6d4"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="282.7" // 2*pi*45
                strokeDashoffset="282.7"
                animate={
                  isInView ? { strokeDashoffset: 282.7 * (1 - 0.7) } : {}
                }
                transition={{ duration: 1.5, ease: "easeOut" }}
                transform="rotate(-90 50 50)"
              />

              {/* Ring 2: Marketing (20%) - Middle Purple */}
              <motion.circle
                cx="50"
                cy="50"
                r="38"
                fill="none"
                stroke="#8b5cf6"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="238.7" // 2*pi*38
                strokeDashoffset="238.7"
                animate={
                  isInView ? { strokeDashoffset: 238.7 * (1 - 0.2) } : {}
                }
                transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
                transform="rotate(90 50 50)" // Rotate opposite/different start for visual interest
              />

              {/* Ring 3: Team (10%) - Inner White */}
              <motion.circle
                cx="50"
                cy="50"
                r="32"
                fill="none"
                stroke="rgba(255,255,255,0.3)"
                strokeWidth="4"
                strokeDasharray="201" // 2*pi*32
                strokeDashoffset="201"
                animate={isInView ? { strokeDashoffset: 201 * (1 - 0.1) } : {}}
                transition={{ duration: 1.5, delay: 0.4, ease: "easeOut" }}
                transform="rotate(180 50 50)"
              />

              {/* Decoration: Scanner Line */}
              <motion.line
                x1="50"
                y1="50"
                x2="50"
                y2="5"
                stroke="url(#cyber-gradient)"
                strokeWidth="0.5"
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              />
            </svg>

            {/* Central Text/Icon */}
            <div className="absolute inset-0 flex flex-col items-center justify-center font-orbitron z-10 pointer-events-none">
              <span className="text-xs text-prophet-cyan tracking-widest animate-pulse">
                TOTAL
              </span>
              <span className="text-2xl font-bold text-white">1B</span>
              <span className="text-xs text-prophet-purple tracking-widest uppercase">
                Supply
              </span>
            </div>
          </div>

          <div className="space-y-4 font-code text-sm">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-prophet-cyan"></div>
              <span>70% Liquidity Pool (Burned)</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-prophet-purple"></div>
              <span>20% CEX Listings & Marketing</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-white/20"></div>
              <span>10% Team (Vested 1 Year)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Tokenomics;
