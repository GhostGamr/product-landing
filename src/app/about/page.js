import Link from "next/link";
import Navbar from "../../components/Navbar";

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 dark:from-stone-900 dark:to-amber-900">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-6xl font-bold text-stone-900 dark:text-amber-50 mb-6 animate-fade-in">
              About
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-700 to-orange-600">
                BrewCraft
              </span>
            </h1>
            <p className="text-xl text-stone-600 dark:text-stone-300 max-w-3xl mx-auto">
              Crafting elegant solutions for the modern workplace. Our story, mission, and the team behind the magic.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white dark:bg-stone-800 rounded-2xl p-8 md:p-12 shadow-lg mb-16">
              <h2 className="text-3xl font-bold text-stone-900 dark:text-amber-50 mb-6">Our Story</h2>
              <div className="prose prose-lg prose-stone dark:prose-invert max-w-none">
                <p className="text-stone-600 dark:text-stone-300 mb-6">
                  BrewCraft was born from a simple observation: teams were drowning in complexity. Every tool promised to simplify workflows, but instead added layers of confusion and friction.
                </p>
                <p className="text-stone-600 dark:text-stone-300 mb-6">
                  We believed there had to be a better way. A way that honored the craft of building great products while removing unnecessary obstacles. Like master coffee brewers who perfect their craft through simplicity and attention to detail, we set out to create tools that enhance rather than complicate.
                </p>
                <p className="text-stone-600 dark:text-stone-300">
                  Today, BrewCraft serves thousands of teams worldwide, helping them focus on what matters most: creating exceptional work together.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 dark:text-amber-50 mb-6">
              Our Mission & Values
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-stone-900 dark:text-amber-50 mb-4">Simplicity First</h3>
              <p className="text-stone-600 dark:text-stone-300">
                We believe the best solutions are the simplest ones. Every feature is carefully considered to add value without complexity.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-amber-600 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-stone-900 dark:text-amber-50 mb-4">Team-Centric</h3>
              <p className="text-stone-600 dark:text-stone-300">
                Great work happens when teams can collaborate effortlessly. We build for connection, not isolation.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-amber-700 to-orange-700 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-stone-900 dark:text-amber-50 mb-4">Craft & Quality</h3>
              <p className="text-stone-600 dark:text-stone-300">
                Like master craftspeople, we obsess over details and take pride in creating tools that last.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-stone-900 dark:text-amber-50 mb-6">
              Meet the Team
            </h2>
            <p className="text-xl text-stone-600 dark:text-stone-300 max-w-2xl mx-auto">
              A passionate group of designers, engineers, and dreamers working to make work better.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center bg-white dark:bg-stone-800 rounded-xl p-8 shadow-lg">
              <div className="w-24 h-24 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-2xl font-bold text-white">JS</span>
              </div>
              <h3 className="text-xl font-semibold text-stone-900 dark:text-amber-50 mb-2">Jane Smith</h3>
              <p className="text-amber-600 dark:text-amber-400 mb-4">Co-Founder & CEO</p>
              <p className="text-stone-600 dark:text-stone-300 text-sm">
                Former product leader at top tech companies. Passionate about creating tools that empower teams.
              </p>
            </div>

            <div className="text-center bg-white dark:bg-stone-800 rounded-xl p-8 shadow-lg">
              <div className="w-24 h-24 bg-gradient-to-r from-amber-600 to-orange-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-2xl font-bold text-white">AD</span>
              </div>
              <h3 className="text-xl font-semibold text-stone-900 dark:text-amber-50 mb-2">Alex Davis</h3>
              <p className="text-amber-600 dark:text-amber-400 mb-4">Co-Founder & CTO</p>
              <p className="text-stone-600 dark:text-stone-300 text-sm">
                Full-stack engineer with 15+ years of experience building scalable systems and beautiful interfaces.
              </p>
            </div>

            <div className="text-center bg-white dark:bg-stone-800 rounded-xl p-8 shadow-lg">
              <div className="w-24 h-24 bg-gradient-to-r from-amber-700 to-orange-700 rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-2xl font-bold text-white">MR</span>
              </div>
              <h3 className="text-xl font-semibold text-stone-900 dark:text-amber-50 mb-2">Maya Rodriguez</h3>
              <p className="text-amber-600 dark:text-amber-400 mb-4">Head of Design</p>
              <p className="text-stone-600 dark:text-stone-300 text-sm">
                Award-winning designer who believes that great design is invisible and makes complex things simple.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-amber-600 to-orange-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Join Our Journey?
          </h2>
          <p className="text-xl text-amber-100 mb-8">
            Let's craft something amazing together.
          </p>
          <Link href="/contact" className="inline-block px-8 py-4 bg-white text-amber-700 font-medium rounded-full hover:bg-amber-50 transition-all duration-300 transform hover:scale-105 shadow-lg">
            Get in Touch
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-amber-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">BrewCraft</h3>
            <p className="text-stone-400 mb-8">Crafting elegant solutions for modern teams.</p>
            <div className="flex justify-center space-x-6">
              <Link href="#" className="text-stone-400 hover:text-amber-300 transition-colors duration-300">
                Privacy Policy
              </Link>
              <Link href="#" className="text-stone-400 hover:text-amber-300 transition-colors duration-300">
                Terms of Service
              </Link>
              <Link href="/contact" className="text-stone-400 hover:text-amber-300 transition-colors duration-300">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}