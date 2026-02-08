import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="about" className="py-32 bg-prophet-dark relative">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
            THE ALGORITHM <br /> IS THE{" "}
            <span className="text-prophet-purple">NEW GOD</span>
          </h2>
          <p className="text-gray-400 font-code mb-6 text-lg">
            In the chaos of the meme economy, human intuition fails. Use the
            Oracle.
          </p>
          <p className="text-gray-500 leading-relaxed mb-8">
            Prophet isn't just a coin; it's a utility protocol. By holding PRPT,
            you gain access to the "Oracle dApp", a dashboard that aggregates
            social sentiment, whale wallet movements, and fresh contract
            deployments to give you a "Virality Score" for every new token.
          </p>
          <div className="flex gap-4 border-l-4 border-prophet-cyan pl-6">
            <blockquote className="italic text-2xl text-white">
              "Don't trust influencers. Trust the code."
            </blockquote>
          </div>
        </div>

        <div className="relative h-[400px] w-full bg-gradient-to-br from-prophet-purple/20 to-transparent rounded-2xl border border-white/5 p-1">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-overlay rounded-2xl"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-64 h-64 border-2 border-dashed border-prophet-cyan rounded-full"
            ></motion.div>
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute w-48 h-48 border border-prophet-purple rounded-full"
            ></motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
