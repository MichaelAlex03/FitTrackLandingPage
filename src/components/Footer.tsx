import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-[#0A0E1A] border-t border-[#1E2433] py-16 px-8 lg:px-16">
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-center w-full">
        <div className="mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-xl bg-linear-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
              <span className="text-white font-bold text-lg">F</span>
            </div>
            <span className="text-white font-bold text-xl">
              Fitness Tracker
            </span>
          </div>
          <p className="text-gray-500">Your AI-powered fitness companion</p>
        </div>

        <div className="flex flex-wrap gap-6 mb-10">
          <a
            href="#"
            className="text-gray-400 hover:text-indigo-400 font-medium text-sm transition-colors"
          >
            Privacy Policy
          </a>
          <a
            href="#"
            className="text-gray-400 hover:text-indigo-400 font-medium text-sm transition-colors"
          >
            Terms of Service
          </a>
          <a
            href="#"
            className="text-gray-400 hover:text-indigo-400 font-medium text-sm transition-colors"
          >
            Contact Support
          </a>
        </div>

        <div className="border-t border-[#1E2433] pt-6 ">
          <p className="text-gray-500 text-sm text-center">
            © 2024 Fitness Tracker. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer