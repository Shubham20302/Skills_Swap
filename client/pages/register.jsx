import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import Image from "next/image";
import { useAuth } from '../hooks/useAuth';
import api from '../lib/api';
import {
  FaCheckCircle,
  FaUser,
  FaEnvelope,
  FaLock,
  FaGoogle,
  FaFacebook,
} from "react-icons/fa";

const commonStyles = {
  inputWrapper:
    "relative group flex items-center w-full rounded-full overflow-hidden shadow-sm transition-all duration-300",
  input:
    "w-full py-3.5 pl-12 pr-4 text-sm text-black placeholder-gray-400 bg-white/70 backdrop-blur-md border border-gray-200 rounded-full focus:outline-none focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500 transition-all duration-300",
  inputIcon:
    "absolute left-4 text-gray-900 peer-focus:text-fuchsia-500 transition-colors",
  button:
    "w-full py-3.5 px-6 font-semibold rounded-full bg-gradient-to-r from-fuchsia-600 to-blue-600 text-white shadow-lg hover:opacity-90 hover:shadow-fuchsia-500/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed",
  socialButton:
    "relative w-full py-3.5 px-6 rounded-full bg-white text-gray-700 border border-gray-200 shadow-sm flex items-center justify-center gap-3 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300",
  link: "font-medium text-fuchsia-600 hover:text-fuchsia-700 transition-colors hover:underline",
};

export default function Register() {
  const router = useRouter();
  const { register: registerUser } = useAuth();
  const [form, setForm] = useState({
    name: '',
    userId: '',
    email: '',
    password: '',
    country: '',
    language: '',
    skills: '',
    interests: '',
  });
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);
  const [userIdStatus, setUserIdStatus] = useState('');
  const [checkingUserId, setCheckingUserId] = useState(false);
  const debounceTimer = useRef(null);

  useEffect(() => {
    if (form.userId.length >= 3) {
      setCheckingUserId(true);
      setUserIdStatus('');
      
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
      
      debounceTimer.current = setTimeout(async () => {
        try {
          const response = await api.get(`/auth/check-userid/${form.userId}`);
          if (response.data.available) {
            setUserIdStatus('available');
          } else {
            setUserIdStatus('taken');
          }
        } catch (err) {
          setUserIdStatus('error');
        } finally {
          setCheckingUserId(false);
        }
      }, 500);
    } else if (form.userId.length > 0) {
      setUserIdStatus('short');
      setCheckingUserId(false);
    } else {
      setUserIdStatus('');
      setCheckingUserId(false);
    }
    
    return () => {
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
    };
  }, [form.userId]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    
    if (userIdStatus !== 'available') {
      setError('Please choose a valid and available user ID');
      return;
    }
    
    setPending(true);
    setError('');
    try {
      const payload = {
        ...form,
        skills: form.skills.split(',').map((item) => item.trim()).filter(Boolean),
        interests: form.interests.split(',').map((item) => item.trim()).filter(Boolean),
      };
      await registerUser(payload);
      router.push('/dashboard');
    } catch (err) {
      setError(err?.response?.data?.message || 'Unable to register');
    } finally {
      setPending(false);
    }
  };

  return (
    <section className="relative bg-white -mx-6 -mt-28 min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
        {/* Left Hero Section */}
        <div className="relative flex items-end px-6 pb-16 pt-60 lg:pb-24 bg-gray-900/90">
          <Image
            src="https://images.unsplash.com/photo-1615956227970-73c634f457ae?q=80&w=3088&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Team collaboration"
            fill
            className="object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
          <div className="relative z-10 max-w-lg">
            <h3 className="text-4xl sm:text-5xl font-bold text-white drop-shadow-lg">
              Join 10k+ learners & <br className="hidden xl:block" />
              exchange skills worldwide
            </h3>
            <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
              {[
                "AI-Powered Matching",
                "Real-time Video Calls",
                "Global Community",
                "Progress Tracking",
              ].map((item, i) => (
                <li
                  key={i}
                  className="flex items-center gap-3 text-white text-lg font-medium"
                >
                  <FaCheckCircle className="text-fuchsia-500 w-5 h-5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Form Section */}
        <div className="flex items-center justify-center px-6 py-16 lg:py-24 bg-gradient-to-br from-white via-gray-50 to-white relative">
          <div className="w-full max-w-md bg-white/70 backdrop-blur-xl shadow-xl rounded-2xl p-8 lg:p-10">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Sign up to <span className="text-fuchsia-600">SkillSwap</span>
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Already have an account?{" "}
              <Link href="/login" className={commonStyles.link}>
                Login
              </Link>
            </p>

            {/* Form */}
            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              {/* Name */}
              <div className={commonStyles.inputWrapper}>
                <FaUser className={commonStyles.inputIcon} />
                <input
                  type="text"
                  placeholder="Enter your full name"
                  className={commonStyles.input}
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* User ID */}
              <div className="relative">
                <div className={commonStyles.inputWrapper}>
                  <FaUser className={commonStyles.inputIcon} />
                  <input
                    type="text"
                    placeholder="Choose a unique username"
                    className={`${commonStyles.input} ${
                      userIdStatus === 'available' ? 'border-green-500' :
                      userIdStatus === 'taken' ? 'border-red-500' :
                      userIdStatus === 'short' ? 'border-yellow-500' : ''
                    }`}
                    id="userId"
                    name="userId"
                    value={form.userId}
                    onChange={handleChange}
                    required
                    minLength={3}
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2">
                    {checkingUserId && (
                      <svg className="h-5 w-5 animate-spin text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    )}
                    {!checkingUserId && userIdStatus === 'available' && (
                      <svg className="h-5 w-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                    {!checkingUserId && userIdStatus === 'taken' && (
                      <svg className="h-5 w-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    )}
                  </div>
                </div>
                {userIdStatus === 'taken' && (
                  <p className="mt-1 text-xs text-red-600">Username already taken</p>
                )}
                {userIdStatus === 'available' && (
                  <p className="mt-1 text-xs text-green-600">Username available!</p>
                )}
              </div>

              {/* Email */}
              <div className={commonStyles.inputWrapper}>
                <FaEnvelope className={commonStyles.inputIcon} />
                <input
                  type="email"
                  placeholder="Enter email"
                  className={commonStyles.input}
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Password */}
              <div className={commonStyles.inputWrapper}>
                <FaLock className={commonStyles.inputIcon} />
                <input
                  type="password"
                  placeholder="Enter password"
                  className={commonStyles.input}
                  id="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Country & Language */}
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Country"
                  className="py-2.5 px-4 text-sm text-black placeholder-gray-400 bg-white/70 backdrop-blur-md border border-gray-200 rounded-full focus:outline-none focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500 transition-all duration-300"
                  name="country"
                  value={form.country}
                  onChange={handleChange}
                />
                <input
                  type="text"
                  placeholder="Language"
                  className="py-2.5 px-4 text-sm text-black placeholder-gray-400 bg-white/70 backdrop-blur-md border border-gray-200 rounded-full focus:outline-none focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500 transition-all duration-300"
                  name="language"
                  value={form.language}
                  onChange={handleChange}
                />
              </div>

              {/* Skills */}
              <input
                type="text"
                placeholder="Your skills (comma-separated)"
                className="w-full py-2.5 px-4 text-sm text-black placeholder-gray-400 bg-white/70 backdrop-blur-md border border-gray-200 rounded-full focus:outline-none focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500 transition-all duration-300"
                name="skills"
                value={form.skills}
                onChange={handleChange}
              />

              {/* Interests */}
              <input
                type="text"
                placeholder="Your interests (comma-separated)"
                className="w-full py-2.5 px-4 text-sm text-black placeholder-gray-400 bg-white/70 backdrop-blur-md border border-gray-200 rounded-full focus:outline-none focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500 transition-all duration-300"
                name="interests"
                value={form.interests}
                onChange={handleChange}
              />

              {error && (
                <div className="rounded-xl bg-rose-50 p-3 border border-rose-200">
                  <p className="text-sm text-rose-800">{error}</p>
                </div>
              )}

              <button type="submit" disabled={pending} className={commonStyles.button}>
                {pending ? 'Creating Account...' : 'Create Account'}
              </button>
            </form>

            {/* Social Buttons */}
            <div className="mt-6 space-y-3">
              <button type="button" className={commonStyles.socialButton}>
                <FaGoogle className="text-rose-500 w-5 h-5" />
                Sign up with Google
              </button>
              <button type="button" className={commonStyles.socialButton}>
                <FaFacebook className="text-blue-600 w-5 h-5" />
                Sign up with Facebook
              </button>
            </div>

            {/* Footer Note */}
            <p className="mt-5 text-xs text-gray-500 leading-relaxed">
              By creating an account, you agree to our{" "}
              <Link href="#" className={commonStyles.link}>
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="#" className={commonStyles.link}>
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
