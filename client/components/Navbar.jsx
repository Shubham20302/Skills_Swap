"use client";
import Link from "next/link";
import { useRouter } from 'next/router';
import { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { useAuth } from '../hooks/useAuth';
import { useChat } from '../hooks/useChat';

export default function Navbar() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { unreadCount } = useChat();
  const [navigation, setNavigation] = useState(false);
  const [pageScroll, setPageScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => setPageScroll(window.scrollY >= 90);

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleLogout = () => {
    logout();
    setNavigation(false);
    router.push('/');
  };

  const publicLinks = [
    { id: 1, link: "Features", href: "/#features" },
    { id: 2, link: "How it Works", href: "/#how-it-works" },
    { id: 3, link: "Skills", href: "/#skills" },
  ];

  const authLinks = [
    { id: 1, link: "Dashboard", href: "/dashboard" },
    { id: 2, link: "Friends", href: "/friends" },
    { id: 3, link: "Messages", href: "/messages" },
    { id: 4, link: "Video Call", href: "/videocall" },
    { id: 5, link: "Profile", href: "/profile" },
  ];

  const displayLinks = user ? authLinks : publicLinks;

  return (
    <div
      className={`w-full h-20 z-50 fixed top-0 bg-black text-white duration-300 ease-in ${
        pageScroll ? "bg-blur shadow-lg" : ""
      }`}
    >
      <div className="flex justify-between items-center w-full h-full max-w-screen-xl mx-auto px-6">
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-2xl font-bold bg-gradient-to-r from-fuchsia-500 to-blue-500 bg-clip-text text-transparent">
            SkillSwap
          </span>
        </Link>

        <div className="flex items-center gap-6">
          <ul className="hidden lg:flex items-center">
            {displayLinks.map(({ id, link, href }) => (
              <li key={id}>
                <Link href={href}>
                  <span className={`ml-8 text-sm uppercase cursor-pointer duration-200 ease-out hover:scale-105 hover:text-fuchsia-400 tracking-wider ${
                    router.pathname === href ? 'text-fuchsia-400' : ''
                  }`}>
                    {link}
                    {link === "Messages" && unreadCount > 0 && (
                      <span className="ml-1 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-fuchsia-600 rounded-full">
                        {unreadCount > 9 ? '9+' : unreadCount}
                      </span>
                    )}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          {user ? (
            <div className="hidden lg:flex items-center gap-4 ml-4">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-500 to-blue-500 text-xs font-bold text-white shadow-md">
                  {user.name?.charAt(0).toUpperCase() || 'U'}
                </div>
                <span className="text-sm font-medium text-white">
                  {user.name}
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="px-6 py-2 rounded-full bg-gradient-to-r from-fuchsia-600 to-blue-600 text-white text-sm font-semibold hover:opacity-90 transition-all duration-300"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="hidden lg:flex items-center gap-4">
              <Link href="/login">
                <span className="text-sm uppercase cursor-pointer duration-200 ease-out hover:scale-105 hover:text-fuchsia-400 tracking-wider">
                  Login
                </span>
              </Link>
              <Link href="/register">
                <span className="px-6 py-2 rounded-full bg-gradient-to-r from-fuchsia-600 to-blue-600 text-white text-sm font-semibold hover:opacity-90 transition-all duration-300 inline-block">
                  Sign Up
                </span>
              </Link>
            </div>
          )}

          {!navigation && (
            <div
              className="lg:hidden cursor-pointer"
              onClick={() => setNavigation(true)}
            >
              <FaBars size={30} />
            </div>
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={
          navigation
            ? "lg:hidden fixed left-0 top-0 w-full h-full bg-black/70 backdrop-blur z-50"
            : ""
        }
        onClick={() => setNavigation(false)}
      >
        <div
          className={`fixed top-0 ${
            navigation ? "left-0" : "left-[-100%]"
          } w-4/5 h-full bg-gradient-to-r from-fuchsia-600 to-blue-600 text-white p-10 ease-in duration-500 z-50`}
          onClick={(e) => e.stopPropagation()}
        >
          <div>
            <div className="flex w-full items-center justify-between">
              <Link href="/">
                <h2
                  onClick={() => setNavigation(false)}
                  className="text-3xl font-bold uppercase underline underline-offset-2 tracking-wider cursor-pointer"
                >
                  SkillSwap
                </h2>
              </Link>
              <div
                onClick={() => setNavigation(false)}
                className="p-3 cursor-pointer"
              >
                <FaTimes size={30} />
              </div>
            </div>
          </div>

          <div className="mt-24 flex flex-col h-fit gap-10">
            <ul className="uppercase space-y-6">
              {displayLinks.map(({ id, link, href }) => (
                <li key={id}>
                  <Link href={href}>
                    <span
                      onClick={() => setNavigation(false)}
                      className="py-4 text-2xl tracking-wider cursor-pointer hover:text-white/80 flex items-center gap-2"
                    >
                      {link}
                      {link === "Messages" && unreadCount > 0 && (
                        <span className="inline-flex items-center justify-center w-6 h-6 text-sm font-bold text-white bg-white/30 rounded-full">
                          {unreadCount > 9 ? '9+' : unreadCount}
                        </span>
                      )}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            {user ? (
              <div className="pt-6 border-t border-white/30">
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 text-lg font-bold text-white">
                    {user.name?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <span className="text-xl font-medium">{user.name}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full py-3 rounded-full bg-white/20 text-white text-lg font-semibold hover:bg-white/30 transition-all uppercase tracking-wider"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                <Link href="/login">
                  <span
                    onClick={() => setNavigation(false)}
                    className="block py-3 text-center rounded-full bg-white/20 text-white text-lg font-semibold hover:bg-white/30 transition-all uppercase tracking-wider"
                  >
                    Login
                  </span>
                </Link>
                <Link href="/register">
                  <span
                    onClick={() => setNavigation(false)}
                    className="block py-3 text-center rounded-full bg-white text-fuchsia-600 text-lg font-semibold hover:bg-white/90 transition-all uppercase tracking-wider"
                  >
                    Sign Up
                  </span>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
