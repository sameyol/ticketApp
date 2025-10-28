const Footer = () => {
  return (
    <footer className="bg-gray-100 mt-10">
      <div className="max-w-[1440px] mx-auto py-6 px-4 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-600 text-sm">
        <p>© {new Date().getFullYear()} TicketEase — All Rights Reserved.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-blue-600">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-blue-600">
            Terms
          </a>
          <a href="#" className="hover:text-blue-600">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
