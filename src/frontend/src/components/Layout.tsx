import { Button } from "@/components/ui/button";
import { Link, Outlet, useLocation } from "@tanstack/react-router";
import { Menu, Phone, Truck, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import AIChatWidget from "./AIChatWidget";

const navLinks = [
  { to: "/", label: "Home", color: "bg-orange-500" },
  { to: "/booking", label: "Booking", color: "bg-purple-600" },
  { to: "/tracking", label: "Tracking", color: "bg-blue-600" },
  { to: "/my-shipments", label: "My Shipments", color: "bg-teal-600" },
  { to: "/pricing", label: "Pricing", color: "bg-green-600" },
  { to: "/fast-service", label: "⚡ Fast", color: "bg-yellow-500" },
  { to: "/ai-assistant", label: "🤖 AI", color: "bg-pink-600" },
  { to: "/about", label: "About", color: "bg-indigo-600" },
  { to: "/contact", label: "Contact", color: "bg-red-600" },
  { to: "/drs", label: "📋 DRS", color: "bg-rose-600" },
  { to: "/admin", label: "🔐 Admin", color: "bg-gray-700" },
  { to: "/offers", label: "🎁 Offers", color: "bg-emerald-600" },
  { to: "/booking-history", label: "📜 History", color: "bg-amber-600" },
  { to: "/bulk-booking", label: "📦 Bulk", color: "bg-violet-600" },
  { to: "/insurance", label: "🛡️ Insurance", color: "bg-cyan-600" },
  { to: "/pickup", label: "🗓️ Pickup", color: "bg-lime-600" },
  { to: "/notifications", label: "🔔 Alerts", color: "bg-sky-600" },
  { to: "/reviews", label: "⭐ Reviews", color: "bg-yellow-600" },
  { to: "/faq", label: "❓ FAQ", color: "bg-fuchsia-600" },
  { to: "/locator", label: "📍 Locator", color: "bg-orange-700" },
];

const marqueeKeys = ["a", "b", "c"];

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { identity, login, clear, isLoggingIn } = useInternetIdentity();
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Sticky Header — includes flag bar + marquee + nav */}
      <header className="sticky top-0 z-50">
        {/* India Flag Bar */}
        <div className="india-flag-bar w-full" />

        {/* All India Available Marquee Banner */}
        <div className="w-full bg-gradient-to-r from-orange-600 via-orange-500 to-yellow-500 py-1.5 overflow-hidden">
          <div className="flex animate-marquee whitespace-nowrap">
            {marqueeKeys.map((key) => (
              <span
                key={key}
                className="flex items-center gap-6 mx-4 text-white text-xs font-bold uppercase tracking-wider"
              >
                <span>🇮🇳 ALL INDIA AVAILABLE</span>
                <span>•</span>
                <span>🚚 500+ CITIES COVERED</span>
                <span>•</span>
                <span>⚡ EXPRESS DELIVERY</span>
                <span>•</span>
                <span>📦 BOOK NOW — DELIVER ANYWHERE</span>
                <span>•</span>
                <span>💯 TRUSTED COURIER SERVICE</span>
                <span>•</span>
                <span>📞 24/7 SUPPORT</span>
                <span>•</span>
              </span>
            ))}
          </div>
        </div>

        {/* Main Nav Bar */}
        <div className="bg-[#0A0A0A] border-b border-orange-900/30 shadow-lg">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2 font-display font-bold text-xl text-white shrink-0"
              data-ocid="nav.link"
            >
              <div className="w-8 h-8 rounded-md gradient-saffron flex items-center justify-center">
                <Truck className="w-4 h-4 text-white" />
              </div>
              <span className="hidden md:inline">
                Mokariya <span className="text-orange-400">Courier</span>{" "}
                Service
                <span className="hidden lg:inline text-xs font-normal text-gray-400 ml-1">
                  All India
                </span>
              </span>
            </Link>

            {/* Desktop Nav — scrollable */}
            <nav
              className="hidden lg:flex items-center gap-1 overflow-x-auto max-w-[65vw] scrollbar-none"
              aria-label="Main navigation"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`text-xs font-semibold px-2.5 py-1.5 rounded-full transition-all whitespace-nowrap ${
                    location.pathname === link.to
                      ? `${link.color} text-white shadow-md`
                      : "text-gray-300 hover:text-white hover:bg-white/10"
                  }`}
                  data-ocid="nav.link"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Auth + CTA */}
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              {identity ? (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clear}
                  className="text-gray-300 hover:text-white hover:bg-white/10"
                  data-ocid="nav.button"
                >
                  Logout
                </Button>
              ) : (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={login}
                  disabled={isLoggingIn}
                  className="text-gray-300 hover:text-white hover:bg-white/10"
                  data-ocid="nav.button"
                >
                  {isLoggingIn ? "Logging in..." : "Login"}
                </Button>
              )}
              <Link to="/booking">
                <Button
                  size="sm"
                  className="gradient-saffron text-white border-0 shadow-md"
                  data-ocid="nav.primary_button"
                >
                  Book Now
                </Button>
              </Link>
            </div>

            {/* Mobile toggle */}
            <button
              type="button"
              className="lg:hidden p-2 rounded-md hover:bg-white/10 text-white"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation"
              data-ocid="nav.toggle"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="lg:hidden bg-[#0A0A0A] border-t border-orange-900/30 overflow-hidden"
              >
                <nav className="container mx-auto px-4 py-4 grid grid-cols-2 gap-2">
                  {navLinks.map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      className={`text-sm font-semibold px-4 py-2 rounded-full transition-all text-center ${
                        location.pathname === link.to
                          ? `${link.color} text-white shadow-md`
                          : "text-gray-300 hover:text-white hover:bg-white/10"
                      }`}
                      onClick={() => setMobileOpen(false)}
                      data-ocid="nav.link"
                    >
                      {link.label}
                    </Link>
                  ))}
                  <div className="col-span-2 flex items-center gap-3 pt-2 border-t border-orange-900/30">
                    {identity ? (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={clear}
                        className="border-gray-600 text-gray-300"
                        data-ocid="nav.button"
                      >
                        Logout
                      </Button>
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={login}
                        disabled={isLoggingIn}
                        className="border-gray-600 text-gray-300"
                        data-ocid="nav.button"
                      >
                        {isLoggingIn ? "Logging in..." : "Login"}
                      </Button>
                    )}
                    <Link to="/booking" onClick={() => setMobileOpen(false)}>
                      <Button
                        size="sm"
                        className="gradient-saffron text-white border-0"
                        data-ocid="nav.primary_button"
                      >
                        Book Now
                      </Button>
                    </Link>
                  </div>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-brand-black text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-md gradient-saffron flex items-center justify-center">
                  <Truck className="w-4 h-4 text-white" />
                </div>
                <span className="font-display font-bold text-lg">
                  Mokariya <span className="text-orange-400">Courier</span>{" "}
                  Service
                </span>
              </div>
              <p className="text-xs text-orange-400 font-semibold mb-2 uppercase tracking-wider">
                All India
              </p>
              <p className="text-sm text-gray-400 leading-relaxed">
                Pan-India courier services you can count on. Delivering trust
                with every package.
              </p>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-display font-semibold mb-4 text-sm uppercase tracking-wider text-purple-400">
                Services
              </h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <Link
                    to="/fast-service"
                    className="hover:text-yellow-400 transition-colors"
                  >
                    ⚡ Fast Service
                  </Link>
                </li>
                <li>
                  <Link
                    to="/booking"
                    className="hover:text-orange-400 transition-colors"
                  >
                    Express Delivery
                  </Link>
                </li>
                <li>
                  <Link
                    to="/booking"
                    className="hover:text-blue-400 transition-colors"
                  >
                    Freight &amp; Cargo
                  </Link>
                </li>
                <li>
                  <Link
                    to="/pricing"
                    className="hover:text-green-400 transition-colors"
                  >
                    Pricing Calculator
                  </Link>
                </li>
                <li>
                  <Link
                    to="/offers"
                    className="hover:text-emerald-400 transition-colors"
                  >
                    🎁 Special Offers
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-display font-semibold mb-4 text-sm uppercase tracking-wider text-blue-400">
                Company
              </h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <Link
                    to="/about"
                    className="hover:text-indigo-400 transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="hover:text-red-400 transition-colors"
                  >
                    Contact
                  </Link>
                </li>
                <li>
                  <Link
                    to="/ai-assistant"
                    className="hover:text-pink-400 transition-colors"
                  >
                    🤖 AI Assistant
                  </Link>
                </li>
                <li>
                  <Link
                    to="/my-shipments"
                    className="hover:text-teal-400 transition-colors"
                  >
                    My Shipments
                  </Link>
                </li>
                <li>
                  <Link
                    to="/booking-history"
                    className="hover:text-amber-400 transition-colors"
                  >
                    📜 Booking History
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-display font-semibold mb-4 text-sm uppercase tracking-wider text-green-400">
                Contact
              </h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-orange-400" />{" "}
                  +91-98112-72404
                </li>
                <li>support@mokariyacourier.in</li>
                <li>123 Logistics Way</li>
                <li>Ahmedabad, Gujarat 380001</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-gray-500">
            <p>
              &copy; {new Date().getFullYear()} Mokariya Courier Service All
              India. All rights reserved.
            </p>
            <p>
              Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-400 hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>

      <AIChatWidget />
    </div>
  );
}
