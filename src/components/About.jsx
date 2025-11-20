import React from 'react';
import coffeePlant from '../assets/coffee-plant.jpg';

const About = () => {
    return (
        <section id="about" className="py-24 bg-off-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Image Grid */}
                    <div className="relative">
                        <div className="absolute -top-4 -left-4 w-24 h-24 bg-rich-gold/20 rounded-full -z-10"></div>
                        <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-forest-green/10 rounded-full -z-10"></div>
                        <img
                            src={coffeePlant}
                            alt="Coffee Cherries"
                            className="rounded-2xl shadow-2xl w-full object-cover h-[500px] transform hover:scale-[1.02] transition-transform duration-500"
                        />
                        <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-md p-6 rounded-xl shadow-lg max-w-xs border-l-4 border-rich-gold">
                            <p className="text-forest-green font-serif text-lg italic">
                                "Grown under the canopy of indigenous forest trees."
                            </p>
                        </div>
                    </div>

                    {/* Text Content */}
                    <div>
                        <h2 className="text-forest-green font-serif text-4xl md:text-5xl font-bold mb-8">
                            Born in the <br />
                            <span className="text-rich-gold">Guji Highlands</span>
                        </h2>
                        <div className="space-y-6 text-lg text-stone-600 leading-relaxed">
                            <p>
                                Our farm is located in the heart of the Guji Zone, a region legendary for producing some of Ethiopia’s most complex and flavorful coffees.
                            </p>
                            <p>
                                Nestled under the canopy of indigenous forest trees at altitudes exceeding 2,000 meters, our coffee cherries mature slowly, developing dense sugars. We hand-pick only the ripest red cherries to ensure the highest quality cup.
                            </p>
                            <p>
                                The unique microclimate, combined with our meticulous processing methods, results in a coffee that is not just a beverage, but an experience of the land itself.
                            </p>
                        </div>
                        <div className="mt-10 flex gap-8">
                            <div className="text-center">
                                <div className="text-3xl font-bold text-forest-green font-serif">2,100+</div>
                                <div className="text-sm text-stone-500 uppercase tracking-wider mt-1">MASL Altitude</div>
                            </div>
                            <div className="w-px bg-stone-300"></div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-forest-green font-serif">100%</div>
                                <div className="text-sm text-stone-500 uppercase tracking-wider mt-1">Organic</div>
                            </div>
                            <div className="w-px bg-stone-300"></div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-forest-green font-serif">G1</div>
                                <div className="text-sm text-stone-500 uppercase tracking-wider mt-1">Grade</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
