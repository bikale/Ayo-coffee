import React from 'react';
import { Droplets, Sun } from 'lucide-react';

const Products = () => {
    return (
        <section id="products" className="py-24 bg-stone-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-forest-green mb-4">Our Coffee</h2>
                    <p className="text-stone-600 max-w-2xl mx-auto text-lg">
                        Two distinct processing methods, one exceptional origin.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                    {/* Natural Process Card */}
                    <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-stone-100">
                        <div className="h-64 overflow-hidden relative">
                            <div className="absolute top-4 right-4 bg-rich-gold text-forest-green px-4 py-1 rounded-full text-sm font-bold z-10 shadow-md">
                                Grade 1
                            </div>
                            <img
                                src="https://images.unsplash.com/photo-1552346989-e069318e20a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                                alt="Natural Process Coffee"
                                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
                            <div className="absolute bottom-4 left-4 text-white">
                                <div className="flex items-center gap-2 mb-1">
                                    <Sun className="w-5 h-5 text-rich-gold" />
                                    <span className="font-medium text-rich-gold">Natural Process</span>
                                </div>
                            </div>
                        </div>
                        <div className="p-8">
                            <h3 className="text-2xl font-serif font-bold text-forest-green mb-4">Guji Highland Natural</h3>
                            <p className="text-stone-600 mb-6 leading-relaxed">
                                Sun-dried on raised beds to preserve the fruit's natural sweetness. A complex and full-bodied experience.
                            </p>
                            <div className="space-y-3">
                                <div className="flex items-start gap-3">
                                    <span className="text-rich-gold font-bold text-lg">•</span>
                                    <span className="text-stone-700">Strawberry Jam</span>
                                </div>
                                <div className="flex items-start gap-3">
                                    <span className="text-rich-gold font-bold text-lg">•</span>
                                    <span className="text-stone-700">Blueberry</span>
                                </div>
                                <div className="flex items-start gap-3">
                                    <span className="text-rich-gold font-bold text-lg">•</span>
                                    <span className="text-stone-700">Peach</span>
                                </div>
                                <div className="flex items-start gap-3">
                                    <span className="text-rich-gold font-bold text-lg">•</span>
                                    <span className="text-stone-700">Winey Body</span>
                                </div>
                            </div>
                            <button className="w-full mt-8 border-2 border-forest-green text-forest-green py-3 rounded-lg font-medium hover:bg-forest-green hover:text-white transition-colors duration-300">
                                View Details
                            </button>
                        </div>
                    </div>

                    {/* Washed Process Card */}
                    <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-stone-100">
                        <div className="h-64 overflow-hidden relative">
                            <div className="absolute top-4 right-4 bg-rich-gold text-forest-green px-4 py-1 rounded-full text-sm font-bold z-10 shadow-md">
                                Grade 1
                            </div>
                            <img
                                src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                                alt="Washed Process Coffee"
                                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
                            <div className="absolute bottom-4 left-4 text-white">
                                <div className="flex items-center gap-2 mb-1">
                                    <Droplets className="w-5 h-5 text-blue-300" />
                                    <span className="font-medium text-blue-300">Washed Process</span>
                                </div>
                            </div>
                        </div>
                        <div className="p-8">
                            <h3 className="text-2xl font-serif font-bold text-forest-green mb-4">Guji Highland Washed</h3>
                            <p className="text-stone-600 mb-6 leading-relaxed">
                                Meticulously washed and fermented to highlight clarity and floral notes. Clean, bright, and elegant.
                            </p>
                            <div className="space-y-3">
                                <div className="flex items-start gap-3">
                                    <span className="text-rich-gold font-bold text-lg">•</span>
                                    <span className="text-stone-700">Jasmine</span>
                                </div>
                                <div className="flex items-start gap-3">
                                    <span className="text-rich-gold font-bold text-lg">•</span>
                                    <span className="text-stone-700">Lemon Zest</span>
                                </div>
                                <div className="flex items-start gap-3">
                                    <span className="text-rich-gold font-bold text-lg">•</span>
                                    <span className="text-stone-700">Bergamot</span>
                                </div>
                                <div className="flex items-start gap-3">
                                    <span className="text-rich-gold font-bold text-lg">•</span>
                                    <span className="text-stone-700">Honey Finish</span>
                                </div>
                            </div>
                            <button className="w-full mt-8 border-2 border-forest-green text-forest-green py-3 rounded-lg font-medium hover:bg-forest-green hover:text-white transition-colors duration-300">
                                View Details
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Products;
