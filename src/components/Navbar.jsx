import React, { useState } from 'react';
import { Menu, X, Coffee } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-white/95 backdrop-blur-sm fixed w-full z-50 shadow-sm border-b border-stone-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20">
                    <div className="flex items-center">
                        <div className="flex-shrink-0 flex items-center gap-2">
                            <Coffee className="h-8 w-8 text-forest-green" />
                            <div className="flex flex-col">
                                <span className="font-serif text-xl font-bold text-forest-green tracking-tight leading-none">
                                    Ayo Coffee
                                </span>
                                <span className="text-xs text-forest-green/80 font-medium tracking-wide">
                                    By Bereket from Guji Highlands
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <a href="#home" className="text-stone-600 hover:text-forest-green transition-colors font-medium">Home</a>
                        <a href="#about" className="text-stone-600 hover:text-forest-green transition-colors font-medium">Our Story</a>
                        <a href="#products" className="text-stone-600 hover:text-forest-green transition-colors font-medium">Our Coffee</a>
                        <a href="#wholesale" className="text-stone-600 hover:text-forest-green transition-colors font-medium">Wholesale</a>
                        <a href="#contact" className="text-stone-600 hover:text-forest-green transition-colors font-medium">Contact</a>
                        <button className="bg-forest-green text-white px-6 py-2.5 rounded-full hover:bg-green-900 transition-colors duration-300 font-medium shadow-lg shadow-green-900/20">
                            Request Samples
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-stone-600 hover:text-forest-green focus:outline-none"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-stone-100">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <a href="#home" className="block px-3 py-2 text-stone-600 hover:text-forest-green hover:bg-stone-50 rounded-md font-medium">Home</a>
                        <a href="#about" className="block px-3 py-2 text-stone-600 hover:text-forest-green hover:bg-stone-50 rounded-md font-medium">Our Story</a>
                        <a href="#products" className="block px-3 py-2 text-stone-600 hover:text-forest-green hover:bg-stone-50 rounded-md font-medium">Our Coffee</a>
                        <a href="#wholesale" className="block px-3 py-2 text-stone-600 hover:text-forest-green hover:bg-stone-50 rounded-md font-medium">Wholesale</a>
                        <a href="#contact" className="block px-3 py-2 text-stone-600 hover:text-forest-green hover:bg-stone-50 rounded-md font-medium">Contact</a>
                        <div className="px-3 py-2">
                            <button className="w-full bg-forest-green text-white px-6 py-2.5 rounded-full hover:bg-green-900 transition-colors duration-300 font-medium shadow-lg">
                                Request Samples
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
