

const Footer = () => {
  return (
    <footer className="w-full bg-gray-900 text-gray-300 py-6 mt-10">
      <div className="max-w-7xl mx-auto px-4">

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Left */}
          <p className="text-sm">
            © {new Date().getFullYear()} TaskManager — All rights reserved.
          </p>

          {/* Right */}
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-blue-400">Privacy Policy</a>
            <a href="#" className="hover:text-blue-400">Terms</a>
            <a href="#" className="hover:text-blue-400">Contact</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
