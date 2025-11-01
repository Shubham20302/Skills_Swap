import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Home() {
  // Deterministic width generator to avoid SSR/CSR hydration mismatch (replaces Math.random())
  const widthFor = (str) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
    }
    // Map to [60, 100]
    return 60 + (hash % 41);
  };

  return (
    <div className="space-y-16">
      {/* Hero Section - AuraUI Style */}
      <section className="relative -mx-6 overflow-hidden bg-gradient-to-br from-[#1e1b4b] via-gray-900 to-black py-16 sm:py-20 lg:py-28">
        {/* Dot pattern background */}
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#6b21a8_1px,transparent_1px)] [background-size:20px_20px]" />

        <div className="relative z-10 px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Text Block */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left max-w-xl"
          >
            <div className="inline-block mb-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-indigo-500/20 px-4 py-2 text-sm font-bold text-indigo-300 ring-2 ring-indigo-500/30">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                Learn Together, Grow Together
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight tracking-tight">
              Exchange Skills with a{" "}
              <span className="text-indigo-400">Global Community</span>
            </h1>
            <p className="mt-6 text-base text-gray-400 leading-relaxed">
              Connect with mentors and learners worldwide. SkillSwap uses AI to find your perfect match and provides real-time chat and video calls for seamless collaboration.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mt-8">
              <Link
                href="/register"
                className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold bg-white text-gray-900 rounded-md shadow hover:bg-gray-200 transition"
              >
                Get Started Free
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white border border-gray-700 rounded-md hover:bg-gray-800 transition"
              >
                Sign In
              </Link>
            </div>

            <div className="flex items-center gap-8 pt-8 justify-center lg:justify-start">
              <div>
                <p className="text-3xl font-bold text-white">10k+</p>
                <p className="text-sm text-gray-400">Active Learners</p>
              </div>
              <div className="h-12 w-px bg-gray-700"></div>
              <div>
                <p className="text-3xl font-bold text-white">50+</p>
                <p className="text-sm text-gray-400">Countries</p>
              </div>
              <div className="h-12 w-px bg-gray-700"></div>
              <div>
                <p className="text-3xl font-bold text-white">100+</p>
                <p className="text-sm text-gray-400">Skills</p>
              </div>
            </div>
          </motion.div>

          {/* Image Block */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="w-full lg:w-[55%] rounded-2xl overflow-hidden shadow-lg"
          >
            <img
              className="object-cover w-full h-full rounded-2xl"
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop"
              alt="SkillSwap collaboration"
            />
          </motion.div>
        </div>
      </section>

      {/* Feature Cards Section */}
      <section className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border-2 border-gray-700 bg-gradient-to-br from-gray-800 to-gray-900 p-8 shadow-lg transition hover:shadow-2xl hover:border-fuchsia-500/50">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-blue-500/20">
              <svg className="h-6 w-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            </div>
            <h3 className="mb-2 text-xl font-bold text-white">Built-in Video & Chat</h3>
            <p className="text-sm text-gray-400">Chat, video calls, and shared practice rooms all built in.</p>
        </div>

        <div className="rounded-2xl border-2 border-gray-700 bg-gradient-to-br from-gray-800 to-gray-900 p-8 shadow-lg transition hover:shadow-2xl hover:border-fuchsia-500/50">
          <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-500/20">
            <svg className="h-6 w-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <h3 className="mb-2 text-xl font-bold text-white">AI-Powered Matching</h3>
          <p className="text-sm text-gray-400">Smart algorithms find mentors that complement your skills and goals.</p>
        </div>

        <div className="rounded-2xl border-2 border-gray-700 bg-gradient-to-br from-gray-800 to-gray-900 p-8 shadow-lg transition hover:shadow-2xl hover:border-fuchsia-500/50">
          <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-purple-500/20">
            <svg className="h-6 w-6 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
          </div>
          <h3 className="mb-2 text-xl font-bold text-white">Earn Badges</h3>
          <p className="text-sm text-gray-400">Celebrate milestones as you learn and teach across cultures.</p>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 py-16 px-8">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />
        
        <div className="relative z-10 space-y-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            className="text-center"
          >
              <h2 className="text-4xl font-extrabold text-white">How SkillSwap Works</h2>
              <p className="mt-4 text-lg text-indigo-200">Four simple steps to start your learning journey</p>
          </motion.div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {[
              {
                step: "01",
                title: "Create Profile",
                description: "List your skills and what you want to learn",
                icon: (
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                )
              },
              {
                step: "02",
                title: "Find Matches",
                description: "AI suggests perfect learning partners for you",
                icon: (
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                )
              },
              {
                step: "03",
                title: "Connect & Learn",
                description: "Schedule sessions and start skill exchange",
                icon: (
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                )
              },
              {
                step: "04",
                title: "Earn Rewards",
                description: "Get badges and level up your skills",
                icon: (
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                  </svg>
                )
              }
            ].map((item, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group text-center"
              >
                <div className="relative mb-6">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg transition-transform group-hover:scale-110 group-hover:shadow-indigo-500/50">
                    {item.icon}
                  </div>
                  <div className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-white text-sm font-bold text-slate-900">
                    {item.step}
                  </div>
                </div>
                <h3 className="mb-2 text-xl font-bold text-white">{item.title}</h3>
                <p className="text-gray-300">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Skills Section */}
      <section className="space-y-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-4xl font-extrabold text-white">Popular Skills to Exchange</h2>
          <p className="mt-4 text-lg text-gray-400">Discover the most sought-after skills in our community</p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            { name: "Web Development", learners: "2.3k", color: "bg-blue-500", gradient: "from-blue-500 to-cyan-500" },
            { name: "Language Learning", learners: "1.8k", color: "bg-green-500", gradient: "from-green-500 to-emerald-500" },
            { name: "Digital Marketing", learners: "1.5k", color: "bg-purple-500", gradient: "from-purple-500 to-pink-500" },
            { name: "UI/UX Design", learners: "1.2k", color: "bg-pink-500", gradient: "from-pink-500 to-rose-500" },
            { name: "Data Science", learners: "980", color: "bg-orange-500", gradient: "from-orange-500 to-red-500" },
            { name: "Music & Instruments", learners: "1.1k", color: "bg-red-500", gradient: "from-red-500 to-pink-500" }
          ].map((skill, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-2xl border border-gray-700 bg-gradient-to-br from-gray-800 to-gray-900 p-6 shadow-lg transition-all hover:shadow-2xl hover:-translate-y-1 hover:border-fuchsia-500/50"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-white">{skill.name}</h3>
                <span className={`rounded-full px-3 py-1 text-sm font-bold text-white ${skill.color}`}>
                  {skill.learners}
                </span>
              </div>
              <div className="relative h-2 rounded-full bg-gray-700 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${widthFor(skill.name)}%` }}
                  transition={{ duration: 1, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`h-2 rounded-full bg-gradient-to-r ${skill.gradient}`}
                ></motion.div>
              </div>
              <div className="absolute top-0 right-0 w-24 h-24 opacity-10 group-hover:opacity-20 transition-opacity">
                <div className={`w-full h-full rounded-full bg-gradient-to-br ${skill.gradient} blur-2xl`}></div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="space-y-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
            <h2 className="text-4xl font-extrabold text-white">Success Stories</h2>
            <p className="mt-4 text-lg text-gray-400">Hear from our community members worldwide</p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              name: "Sarah Chen",
              role: "UI Designer → Spanish Speaker",
              content: "I taught design principles while learning Spanish from native speakers. Now I can collaborate with international clients!",
              avatar: "SC",
              gradient: "from-blue-500 to-cyan-500"
            },
            {
              name: "Marcus Rodriguez",
              role: "Developer → Guitarist",
              content: "Swapped coding lessons for guitar classes. The AI matching found the perfect partner who shares my music taste!",
              avatar: "MR",
              gradient: "from-purple-500 to-pink-500"
            },
            {
              name: "Aisha Patel",
              role: "Marketing Pro → Python Programmer",
              content: "From zero to building web apps while teaching digital marketing. The community support is incredible!",
              avatar: "AP",
              gradient: "from-orange-500 to-red-500"
            }
          ].map((testimonial, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
                className="group relative rounded-2xl border border-gray-700 bg-gradient-to-br from-gray-800 to-gray-900 p-6 shadow-lg hover:shadow-xl hover:border-fuchsia-500/50 transition-all"
            >
                <div className="absolute top-4 right-4 text-6xl text-gray-700 font-serif">"</div>
              <div className="mb-4 flex items-center gap-4">
                <div className={`flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br ${testimonial.gradient} font-bold text-white text-lg shadow-md`}>
                  {testimonial.avatar}
                </div>
                <div>
                    <h4 className="font-bold text-white">{testimonial.name}</h4>
                    <p className="text-sm text-gray-400">{testimonial.role}</p>
                </div>
              </div>
                <p className="text-gray-300 relative z-10">{testimonial.content}</p>
              <div className="mt-4 flex text-amber-400">
                {"★".repeat(5)}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features Deep Dive */}
      <section className="space-y-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
            <h2 className="text-4xl font-extrabold text-white">Powerful Learning Features</h2>
            <p className="mt-4 text-lg text-gray-400">Everything you need for successful skill exchange</p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {[
              {
                icon: "🎯",
                title: "Smart Scheduling",
                description: "Automated calendar sync and timezone management for seamless global connections",
                  color: "bg-blue-500/20"
              },
              {
                icon: "📚",
                title: "Learning Resources",
                description: "Shared workspace with documents, links, and progress tracking for both partners",
                  color: "bg-purple-500/20"
              },
              {
                icon: "🌍",
                title: "Cultural Exchange",
                description: "Learn not just skills but also cultural perspectives from around the world",
                  color: "bg-green-500/20"
              }
            ].map((feature, index) => (
                <div key={index} className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 shadow-sm hover:shadow-md hover:border-fuchsia-500/50 transition-all">
                <div className={`flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl ${feature.color} text-2xl`}>
                  {feature.icon}
                </div>
                <div>
                    <h3 className="text-xl font-bold text-white">{feature.title}</h3>
                    <p className="mt-1 text-gray-400">{feature.description}</p>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {[
              {
                icon: "🛡️",
                title: "Safe Environment",
                description: "Verified profiles, session recording options, and community guidelines for safety",
                  color: "bg-red-500/20"
              },
              {
                icon: "📊",
                title: "Progress Analytics",
                description: "Track your learning journey with detailed insights and milestone celebrations",
                  color: "bg-orange-500/20"
              },
              {
                icon: "🤝",
                title: "Community Events",
                description: "Join group sessions, workshops, and global skill-sharing events",
                  color: "bg-pink-500/20"
              }
            ].map((feature, index) => (
                <div key={index} className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 shadow-sm hover:shadow-md hover:border-fuchsia-500/50 transition-all">
                <div className={`flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl ${feature.color} text-2xl`}>
                  {feature.icon}
                </div>
                <div>
                    <h3 className="text-xl font-bold text-white">{feature.title}</h3>
                    <p className="mt-1 text-gray-400">{feature.description}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-12 text-center shadow-2xl"
      >
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />
        <div className="relative z-10">
          <h2 className="mb-4 text-4xl font-extrabold text-white">Ready to Start Learning?</h2>
          <p className="mb-8 text-lg text-indigo-100">Join thousands of learners exchanging skills every day</p>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-base font-bold text-indigo-600 shadow-xl transition hover:bg-gray-100"
          >
            Create Your Free Account
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </motion.section>
    </div>
  );
}