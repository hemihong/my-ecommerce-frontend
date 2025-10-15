export default function Footer(){
  return (
<footer className="py-12 mt-16 text-gray-300 bg-gray-900">
  <div className="grid grid-cols-2 gap-8 mx-auto text-sm max-w-7xl sm:grid-cols-4">
    <div>
      <h3 className="mb-3 font-semibold text-white">Get to Know Us</h3>
      <ul className="space-y-2">
        <li>About Amazin+</li>
        <li>Careers</li>
        <li>Blog</li>
      </ul>
    </div>
    <div>
      <h3 className="mb-3 font-semibold text-white">Make Money with Us</h3>
      <ul className="space-y-2">
        <li>Sell Products</li>
        <li>Advertise</li>
      </ul>
    </div>
    <div>
      <h3 className="mb-3 font-semibold text-white">Support</h3>
      <ul className="space-y-2">
        <li>Help Center</li>
        <li>Returns</li>
      </ul>
    </div>
    <div>
      <h3 className="mb-3 font-semibold text-white">Legal</h3>
      <ul className="space-y-2">
        <li>Privacy Policy</li>
        <li>Terms of Use</li>
      </ul>
    </div>
  </div>
  <div className="mt-10 text-xs text-center text-gray-500">
    © {new Date().getFullYear()} Amazin+. All rights reserved.
  </div>
</footer>
  );
}
