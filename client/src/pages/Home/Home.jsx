import React from 'react'

export default function Home() {
  return (
        <div className="min-h-screen bg-gray-100 text-gray-900">
          {/* Hero Section */}
          <header className="flex flex-col items-center text-center py-20 bg-green-50">
            <h2 className="text-4xl font-bold text-green-700">Preserve Your Family Legacy</h2>
            <p className="mt-4 text-gray-600 text-lg max-w-2xl">
              Connect generations and explore your family history with our interactive family tree platform.
            </p>
            <a href="/signup" className="mt-6 px-6 py-3 bg-green-600 text-white text-lg rounded-md hover:bg-green-700">
              Get Started
            </a>
          </header>
    
          {/* Sample Tree Section */}
          <section className="py-16 text-center">
            <h3 className="text-3xl font-semibold text-green-700">Explore Your Family Tree</h3>
            <p className="mt-3 text-gray-600 max-w-xl mx-auto">
              View your ancestry in a structured, visual format. Easily add and manage family members.
            </p>
            <div className="mt-8 flex justify-center">
              <img src="/tree-sample.png" alt="Family Tree Sample" className="w-2/3 md:w-1/2 rounded-md shadow-md" />
            </div>
          </section>
    
          {/* Footer */}
          <footer className="bg-white py-6 text-center text-gray-700 shadow-inner">
            <p>&copy; 2025 Family Tree. All Rights Reserved.</p>
          </footer>
        </div>
    
  )
}
