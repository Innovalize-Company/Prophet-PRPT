import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Brain, Scan, Zap, Crosshair } from "lucide-react";

const terminals = [
  {
    id: 1,
    cmd: "> ANALYZING SENTIMENT...",
    result: "BULLISH (89%)",
    color: "text-green-400",
  },
  {
    id: 2,
    cmd: "> DETECTING WHALE MOVEMENT...",
    result: "2 New Wallets Found",
    color: "text-prophet-cyan",
  },
  {
    id: 3,
    cmd: "> PATTERN MATCHING...",
    result: "Frog-Theme Detected",
    color: "text-prophet-purple",
  },
];

const Features = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section
      id="features"
      ref={containerRef}
      className="py-32 bg-black relative overflow-hidden"
    >
      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-20 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            SCANNING THE <span className="text-prophet-glitch">MATRIX</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto font-code">
            // Our neural engines process 4TB of social data per second to find
            the signal in the noise.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: Brain,
              title: "Neural Analysis",
              desc: "Deep learning models trained on 5 years of meme history.",
            },
            {
              icon: Scan,
              title: "Real-time Scan",
              desc: "Live monitoring of X, Telegram, and Discord API streams.",
            },
            {
              icon: Crosshair,
              title: "Sniper Execution",
              desc: "Instant contract auditing and liquidity locking verification.",
            },
            {
              icon: Zap,
              title: "Velocity Tracking",
              desc: "Identifying viral velocity before it hits mainstream.",
            },
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 border border-white/10 bg-white/5 hover:bg-white/10 transition-colors group cursor-crosshair"
            >
              <feature.icon className="w-12 h-12 text-prophet-cyan mb-6 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-xl font-bold mb-4 font-orbitron">
                {feature.title}
              </h3>
              <p className="text-gray-400 text-sm font-code leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Demo/Terminal Section */}
        <motion.div
          style={{ y }}
          className="mt-32 max-w-4xl mx-auto border border-prophet-purple/50 bg-black/80 backdrop-blur-xl p-6 rounded-lg shadow-[0_0_50px_rgba(109,40,217,0.3)]"
        >
          <div className="flex gap-2 mb-4">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <div className="font-code text-sm space-y-4">
            {terminals.map((t) => (
              <div key={t.id} className="border-b border-white/5 pb-2">
                <div className="text-gray-500 mb-1">{t.cmd}</div>
                <div className={`${t.color} font-bold animate-pulse`}>
                  {t.result}
                </div>
              </div>
            ))}
            <div className="text-prophet-glitch mt-4">
              _ CURSOR AWAITING INPUT...
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
