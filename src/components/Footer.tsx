const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center justify-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-teal-500 rounded-lg flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-sm">PA</span>
            </div>
            <span className="text-xl font-bold">Pawan Achyutanand</span>
          </div>

          <div className="flex items-center gap-2 text-gray-400">
            <span>Crafted with passion by Pawan Achyutanand</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
