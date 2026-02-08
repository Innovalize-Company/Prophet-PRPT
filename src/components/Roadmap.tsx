import { motion } from "framer-motion";

const phases = [
  {
    phase: "PHASE 01",
    title: "AWAKENING",
    items: [
      "Protocol Launch",
      "Initial Liquidity Burn",
      "1,000 Holders",
      "CoinGecko Listing",
    ],
  },
  {
    phase: "PHASE 02",
    title: "ASCENSION",
    items: [
      "Oracle dApp Beta",
      "CEX Listings",
      "10,000 Holders",
      "Viral Marketing Campaign",
    ],
  },
  {
    phase: "PHASE 03",
    title: "DOMINATION",
    items: [
      "AI Trading Bot Release",
      "Tier 1 Exchange",
      "DAO Governance",
      "Merch Drop",
    ],
  },
];

const Roadmap = () => {
  return (
    <section id="roadmap" className="py-32 bg-prophet-dark overflow-x-hidden">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-6xl font-bold mb-20 text-center font-orbitron">
          THE <span className="text-prophet-cyan">PROPHECY</span>
        </h2>

        <div className="relative">
          {/* Connecting Line (Vertical on mobile, Horizontal on desktop) */}
          <div className="absolute left-8 top-0 bottom-0 w-1 bg-prophet-purple/20 md:left-0 md:right-0 md:top-1/2 md:h-1 md:w-full"></div>

          <div className="grid md:grid-cols-3 gap-12">
            {phases.map((phase, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="relative bg-black/50 border border-white/10 p-8 pt-12 hover:bg-white/5 transition-colors group"
              >
                {/* Node Point */}
                <div className="absolute left-8 top-[-6px] -translate-x-1/2 md:left-1/2 md:top-[-6px] md:-translate-x-1/2 w-4 h-4 bg-prophet-dark border-2 border-prophet-cyan rounded-full z-10 group-hover:scale-150 transition-transform shadow-[0_0_10px_#06b6d4]"></div>

                <div className="text-prophet-cyan font-code text-sm mb-2">
                  {phase.phase}
                </div>
                <h3 className="text-2xl font-bold mb-6 font-orbitron group-hover:text-prophet-glitch transition-colors">
                  {phase.title}
                </h3>
                <ul className="space-y-3">
                  {phase.items.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-center gap-2 text-gray-400 font-code text-sm"
                    >
                      <span className="text-prophet-purple">►</span> {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Roadmap;
