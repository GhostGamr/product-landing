import Link from "next/link";
import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 dark:from-stone-900 dark:to-amber-900">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-32">
          <div className="text-center animate-fade-in">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-stone-900 dark:text-amber-50 mb-6 animate-slide-up">
              Craft Your
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-700 to-orange-600 animate-gradient">
                Perfect Workflow
              </span>
            </h1>
            <p className="text-xl sm:text-2xl text-stone-600 dark:text-stone-300 mb-12 max-w-3xl mx-auto animate-slide-up-delay">
              Elegant solutions for modern teams. Simple, powerful, and beautifully crafted.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up-delay-2">
              <button className="px-8 py-4 bg-gradient-to-r from-amber-600 to-orange-600 text-white font-medium rounded-full hover:from-amber-700 hover:to-orange-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                Get Started Free
              </button>
              <button className="px-8 py-4 border-2 border-stone-300 dark:border-stone-600 text-stone-700 dark:text-stone-300 font-medium rounded-full hover:border-amber-500 hover:text-amber-600 dark:hover:text-amber-400 transition-all duration-300">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white dark:bg-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-5xl font-bold text-stone-900 dark:text-amber-50 mb-6 animate-fade-in-up">
              Why Choose BrewCraft?
            </h2>
            <p className="text-xl text-stone-600 dark:text-stone-300 max-w-2xl mx-auto animate-fade-in-up-delay">
              Crafted with care for teams who value simplicity and performance.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="group p-8 bg-amber-50 dark:bg-stone-800 rounded-xl hover:shadow-lg transition-all duration-300 animate-fade-in-up">
              <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-orange-500 rounded-lg flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-stone-900 dark:text-amber-50 mb-3">Lightning Fast</h3>
              <p className="text-stone-600 dark:text-stone-300">Optimized performance that delivers results instantly.</p>
            </div>

            <div className="group p-8 bg-amber-50 dark:bg-stone-800 rounded-xl hover:shadow-lg transition-all duration-300 animate-fade-in-up-delay">
              <div className="w-12 h-12 bg-gradient-to-r from-amber-600 to-orange-600 rounded-lg flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-stone-900 dark:text-amber-50 mb-3">Secure & Reliable</h3>
              <p className="text-stone-600 dark:text-stone-300">Built with security and reliability at its core.</p>
            </div>

            <div className="group p-8 bg-amber-50 dark:bg-stone-800 rounded-xl hover:shadow-lg transition-all duration-300 animate-fade-in-up-delay-2">
              <div className="w-12 h-12 bg-gradient-to-r from-amber-700 to-orange-700 rounded-lg flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-stone-900 dark:text-amber-50 mb-3">Simple & Elegant</h3>
              <p className="text-stone-600 dark:text-stone-300">Clean design that focuses on what matters most.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-amber-600 to-orange-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6 animate-fade-in-up">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-amber-100 mb-12 animate-fade-in-up-delay">
            Join teams who choose simplicity and elegance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up-delay-2">
            <button className="px-8 py-4 bg-white text-amber-700 font-medium rounded-full hover:bg-amber-50 transition-all duration-300 transform hover:scale-105 shadow-lg">
              Start Free Trial
            </button>
            <button className="px-8 py-4 border-2 border-white text-white font-medium rounded-full hover:bg-white hover:text-amber-600 transition-all duration-300">
              Contact Us
            </button>
          </div>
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
