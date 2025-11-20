import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import TechnicalSpecs from './components/TechnicalSpecs';
import Contact from './components/Contact';

function App() {
    return (
        <div className="min-h-screen bg-off-white font-sans text-stone-800">
            <Navbar />
            <main>
                <Hero />
                <About />
                <Products />
                <TechnicalSpecs />
                <Contact />
            </main>

            <footer className="bg-forest-green text-white/60 py-8 border-t border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm">
                        © {new Date().getFullYear()} Guji Highlands Coffee. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-sm">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default App;
