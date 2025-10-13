export default function Footer(){
  return (
    <footer className="bg-[#131921] text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 grid sm:grid-cols-2 md:grid-cols-4 gap-8 py-12 text-sm">
        <div><div className="font-semibold mb-2">Get to Know Us</div><ul className="space-y-1"><li>Careers</li><li>Blog</li></ul></div>
        <div><div className="font-semibold mb-2">Make Money with Us</div><ul className="space-y-1"><li>Sell on Amazon</li><li>Protect Your Brand</li></ul></div>
        <div><div className="font-semibold mb-2">Payment Products</div><ul className="space-y-1"><li>Credit Cards</li><li>Gift Cards</li></ul></div>
        <div><div className="font-semibold mb-2">Let Us Help You</div><ul className="space-y-1"><li>Your Account</li><li>Shipping Rates</li></ul></div>
      </div>
      <div className="text-center text-xs py-6 border-t border-white/10">
        © {new Date().getFullYear()} Amazon UI Clone (education)
      </div>
    </footer>
  );
}
