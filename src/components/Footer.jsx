import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import Swal from "sweetalert2";

export default function Footer() {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.password) {
      Swal.fire({
        icon: "warning",
        title: "Incomplete Fields",
        text: "Please fill in all fields before registering.",
        confirmButtonColor: "#2563eb",
      });
      return;
    }

    // Store data (temporary demo - can connect to backend)
    localStorage.setItem("amazin_user", JSON.stringify(formData));

    Swal.fire({
      icon: "success",
      title: "Registration Successful 🎉",
      text: "Welcome to Amazin+! Your account has been created successfully.",
      confirmButtonColor: "#2563eb",
      timer: 2000,
      showConfirmButton: false,
    });

    // Close modal after success
    setTimeout(() => {
      setShowModal(false);
      setFormData({ name: "", email: "", password: "" });
    }, 2000);
  };

  return (
    <footer className="relative py-12 mt-16 text-gray-300 bg-gray-900">
      {/* Footer Links */}
      <div className="grid grid-cols-2 gap-8 mx-auto text-sm max-w-7xl sm:grid-cols-4">
        <div>
          <h3 className="mb-3 font-semibold text-white">Get to Know Us</h3>
          <ul className="space-y-2">
            <li className="transition cursor-pointer hover:text-blue-400">About Amazin+</li>
            <li className="transition cursor-pointer hover:text-blue-400">Careers</li>
            <li className="transition cursor-pointer hover:text-blue-400">Blog</li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-semibold text-white">Make Money with Us</h3>
          <ul className="space-y-2">
            <li className="transition cursor-pointer hover:text-blue-400">Sell Products</li>
            <li className="transition cursor-pointer hover:text-blue-400">Advertise</li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-semibold text-white">Support</h3>
          <ul className="space-y-2">
            <li className="transition cursor-pointer hover:text-blue-400">Help Center</li>
            <li className="transition cursor-pointer hover:text-blue-400">Returns</li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-semibold text-white">Legal</h3>
          <ul className="space-y-2">
            <li className="transition cursor-pointer hover:text-blue-400">Privacy Policy</li>
            <li className="transition cursor-pointer hover:text-blue-400">Terms of Use</li>
          </ul>
        </div>
      </div>

      {/* Create Account CTA */}
      <div className="mt-10 text-center">
        <button
          onClick={() => setShowModal(true)}
          className="px-6 py-3 font-semibold text-blue-600 transition bg-white rounded-full shadow-md hover:bg-blue-50 hover:shadow-lg"
        >
          Create a Free Account
        </button>
      </div>

      {/* Footer Bottom */}
      <div className="mt-6 text-xs text-center text-gray-500">
        © {new Date().getFullYear()} Amazin+. All rights reserved.
      </div>

      {/* 🔹 Create Account Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-2xl shadow-2xl w-[90%] max-w-md p-8 relative"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Close Button */}
              <button
                onClick={() => setShowModal(false)}
                className="absolute text-gray-400 top-4 right-4 hover:text-gray-600"
              >
                <X size={22} />
              </button>

              <h2 className="mb-2 text-2xl font-bold text-center text-gray-800">
                Create Your Amazin+ Account
              </h2>
              <p className="mb-6 text-sm text-center text-gray-500">
                Join our community for exclusive offers, faster checkout, and personalized recommendations.
              </p>

              {/* Form */}
              <form onSubmit={handleRegister} className="space-y-4">
                <div>
                  <label className="block mb-1 text-sm font-medium text-gray-700">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block mb-1 text-sm font-medium text-gray-700">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Gmail.com"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block mb-1 text-sm font-medium text-gray-700">Password</label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="password"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.97 }}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-2.5 font-medium shadow-md transition"
                >
                  Register
                </motion.button>

                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="w-full border border-gray-300 rounded-lg py-2.5 text-gray-700 font-medium hover:bg-gray-100 transition"
                >
                  Cancel
                </button>
              </form>

              <p className="mt-5 text-xs text-center text-gray-500">
                By creating an account, you agree to our{" "}
                <span className="text-blue-600 cursor-pointer hover:underline">Terms</span> and{" "}
                <span className="text-blue-600 cursor-pointer hover:underline">Privacy Policy</span>.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
