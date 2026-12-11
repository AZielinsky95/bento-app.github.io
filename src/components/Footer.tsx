const Footer = () => {
  return (
    <footer className="bg-white py-8 border-t border-gray-100">
      <div className="container mx-auto px-6">
        <div className="text-center space-y-2">
          <nav aria-label="Footer" className="flex justify-center gap-6 text-sm text-gray-500 pb-2">
            <a href="/guides/" className="hover:text-gray-900">Guides</a>
            <a href="/help" className="hover:text-gray-900">Help</a>
            <a href="/privacy" className="hover:text-gray-900">Privacy</a>
            <a href="/terms" className="hover:text-gray-900">Terms</a>
          </nav>
          <p className="text-gray-600 text-sm">
            Made with <span className="text-red-500">❤️</span> by AZIO Labs
          </p>
          <p className="text-gray-400 text-xs">
            © 2026 Bento Personal Finance. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
