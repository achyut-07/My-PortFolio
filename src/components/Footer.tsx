const Footer = () => {
  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-white py-12 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-slate-800/50 to-slate-900/50 dark:from-slate-900/50 dark:to-slate-950/50"></div>
      <div className="absolute top-4 right-4 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl"></div>
      <div className="absolute bottom-4 left-4 w-40 h-40 bg-cyan-500/10 rounded-full blur-2xl"></div>
      
      <div className="container-custom relative z-10">
        <div className="flex flex-col items-center justify-center gap-8">
          <div className="flex items-center gap-4 group">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25 group-hover:scale-110 transition-transform duration-300">
              <span className="text-white font-bold text-lg">PA</span>
            </div>
            <span className="text-2xl font-bold gradient-text">Pawan Achyutanand</span>
          </div>

          <div className="text-center">
            <p className="text-slate-300 dark:text-slate-400 text-lg mb-2">
              Crafted with ❤️ and ☕ by Pawan Achyutanand
            </p>
            <p className="text-slate-400 dark:text-slate-500">
              © {new Date().getFullYear()} All rights reserved
            </p>
          </div>

          <div className="flex gap-3">
            <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-gradient-to-r from-cyan-500 to-teal-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
            <div className="w-2 h-2 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
