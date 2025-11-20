import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
    return (
        <div id="home" className="relative h-screen min-h-[600px] flex items-center justify-center">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1525088553748-01d6e210e00b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2076&q=80"
                    alt="Guji Coffee Farm Landscape"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 bg-gradient-to-b from-black/60 via-black/20 to-black/60"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <span className="inline-block py-1 px-3 rounded-full bg-rich-gold/20 border border-rich-gold/40 text-rich-gold text-sm font-medium mb-6 backdrop-blur-sm">
                    Premium Single Origin
                </span>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight">
                    The Jewel of the <br />
                    <span className="text-rich-gold">Oromia Region</span>
                </h1>
                <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
                    High-altitude specialty coffee (2,100+ MASL), grown in the rich soils of the Guji Zone.
                    Fully traceable, ethically farmed, and export-ready.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <button className="group bg-rich-gold text-forest-green px-8 py-4 rounded-full font-bold text-lg hover:bg-white transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] flex items-center gap-2">
                        Request Current Harvest
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button className="px-8 py-4 rounded-full font-medium text-lg text-white border border-white/30 hover:bg-white/10 backdrop-blur-sm transition-all duration-300">
                        View Our Process
                    </button>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
                    <div className="w-1 h-2 bg-white/60 rounded-full"></div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
