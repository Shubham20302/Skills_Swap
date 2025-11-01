import Image from "next/image";
import Link from "next/link";
import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaGithub,
} from "react-icons/fa";

const Footer = () => {
  const linkStyle =
    "text-gray-400 hover:text-white transition-colors duration-300 cursor-pointer text-sm";

  const sectionTitle =
    "text-white/90 font-semibold tracking-wide text-sm uppercase mb-4";

  const socialStyle =
    "w-10 h-10 flex items-center justify-center rounded-full border border-white/20 bg-white/5 backdrop-blur-sm hover:bg-fuchsia-500 hover:border-fuchsia-500 hover:text-white text-gray-300 transition-all duration-300";

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white overflow-hidden">
      {/* Decorative gradient blobs */}
      <div className="absolute top-0 left-0 w-60 h-60 bg-fuchsia-600/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-60 h-60 bg-blue-600/20 rounded-full blur-3xl animate-pulse"></div>

      <div className="relative pt-20 pb-14 px-6 lg:px-12">
        {/* Top Section */}
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-6 gap-14">
          {/* Brand + Description */}
          <div className="md:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <span className="text-3xl font-bold bg-gradient-to-r from-fuchsia-500 to-blue-500 bg-clip-text text-transparent">
                SkillSwap
              </span>
            </Link>
            <p className="text-gray-400 text-base leading-7 max-w-sm">
              <span className="font-medium text-white">SkillSwap</span> connects learners and mentors worldwide. Exchange skills, grow together, and build meaningful connections through AI-powered matching.
            </p>
          </div>

          {/* Footer Links */}
          <div className="md:col-span-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-10 text-sm">
            <div>
              <h4 className={sectionTitle}>Platform</h4>
              <ul className="space-y-3">
                {["Dashboard", "Find Matches", "Messages", "Video Calls"].map(
                  (item, i) => (
                    <li key={i} className={linkStyle}>
                      <Link href={`/${item.toLowerCase().replace(/ /g, '')}`}>{item}</Link>
                    </li>
                  ),
                )}
              </ul>
            </div>

            <div>
              <h4 className={sectionTitle}>Resources</h4>
              <ul className="space-y-3">
                {["How It Works", "Popular Skills", "Success Stories", "Community"].map((item, i) => (
                  <li key={i} className={linkStyle}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className={sectionTitle}>Company</h4>
              <ul className="space-y-3">
                {["About Us", "Careers", "Blog", "Contact"].map((item, i) => (
                  <li key={i} className={linkStyle}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className={sectionTitle}>Legal</h4>
              <ul className="space-y-3">
                {["Privacy Policy", "Terms of Service", "Cookie Policy", "Guidelines"].map(
                  (item, i) => (
                    <li key={i} className={linkStyle}>
                      {item}
                    </li>
                  ),
                )}
              </ul>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-20 max-w-[800px] mx-auto border-t border-white/10 pt-12 text-center">
          <h4 className="text-white text-xl font-semibold mb-3">
            Stay Connected
          </h4>
          <p className="text-gray-400 mb-8 text-sm">
            Get updates on new features, skills, and learning opportunities.
          </p>
          <form className="flex flex-col sm:flex-row items-center gap-4 justify-center">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full sm:w-auto flex-1 rounded-full border border-white/20 bg-white/10 backdrop-blur-md px-5 py-3 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-fuchsia-500 transition"
            />
            <button
              type="submit"
              className="px-8 py-3 rounded-full bg-gradient-to-r from-fuchsia-600 to-blue-600 hover:from-fuchsia-500 hover:to-blue-500 text-white text-sm font-medium shadow-lg shadow-fuchsia-600/20 transition-all duration-300"
            >
              Subscribe
            </button>
          </form>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          {/* Socials */}
          <div className="flex gap-4 mb-6 md:mb-0">
            {[
              { Icon: FaFacebookF, href: "#" },
              { Icon: FaTwitter, href: "#" },
              { Icon: FaInstagram, href: "#" },
              { Icon: FaGithub, href: "#" }
            ].map(
              ({ Icon, href }, i) => (
                <a key={i} href={href} className={socialStyle}>
                  <Icon className="w-4 h-4" />
                </a>
              ),
            )}
          </div>
          <p className="text-center">
            © {new Date().getFullYear()}{" "}
            <span className="text-white font-medium">SkillSwap</span>. Built with
            ❤️ for learners worldwide.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
