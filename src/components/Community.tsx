import { Twitter, Send, Globe } from "lucide-react";

const Community = () => {
  return (
    <footer className="bg-black py-20 border-t border-white/10 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[300px] bg-prophet-purple/10 blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <h2 className="text-5xl md:text-8xl font-black mb-8 tracking-tighter">
          JOIN THE{" "}
          <span className="text-outline-white hover:text-white transition-colors duration-500 cursor-default">
            COVEN
          </span>
        </h2>
        <p className="text-xl text-gray-400 mb-12 max-w-xl mx-auto">
          The Oracle speaks to those who listen. Don't be left behind in the old
          world.
        </p>

        <div className="flex justify-center gap-8 mb-20">
          {[
            { icon: Twitter, href: "#", color: "hover:text-cyan-400" },
            { icon: Send, href: "#", color: "hover:text-blue-400" }, // Telegram
            { icon: Globe, href: "#", color: "hover:text-purple-400" },
          ].map((social, i) => (
            <a
              key={i}
              href={social.href}
              className={`p-4 bg-white/5 rounded-full border border-white/10 hover:bg-white/10 hover:scale-110 transition-all duration-300 ${social.color}`}
            >
              <social.icon size={32} />
            </a>
          ))}
        </div>

        <div className="border-t border-white/5 pt-8 text-gray-600 text-sm font-code flex flex-col md:flex-row justify-between items-center">
          <div>© 2026 PROPHET PROTOCOL. ALL RIGHTS RESERVED.</div>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Community;
