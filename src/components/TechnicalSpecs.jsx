import React from 'react';

const TechnicalSpecs = () => {
    const specs = [
        { label: "Origin", value: "Guji Zone, Oromia Region" },
        { label: "Altitude", value: "1,900 - 2,300 MASL" },
        { label: "Harvest", value: "October – January" },
        { label: "Moisture", value: "10.5% - 11.5%" },
        { label: "Packaging", value: "60kg Jute Bags + GrainPro" },
        { label: "Shipping", value: "FOB or CIF available" },
    ];

    return (
        <section id="wholesale" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-forest-green mb-6">
                            Wholesale & <br />
                            <span className="text-rich-gold">Export Details</span>
                        </h2>
                        <p className="text-stone-600 text-lg mb-8 leading-relaxed">
                            We partner directly with roasters and importers worldwide to deliver the freshest harvest. Our rigorous quality control ensures consistency in every container.
                        </p>

                        <div className="bg-stone-50 rounded-xl overflow-hidden border border-stone-100 shadow-sm">
                            {specs.map((spec, index) => (
                                <div
                                    key={index}
                                    className={`flex border-b border-stone-200 last:border-0 ${index % 2 === 0 ? 'bg-white' : 'bg-stone-50'
                                        }`}
                                >
                                    <div className="w-1/3 py-4 px-6 font-bold text-forest-green border-r border-stone-200">
                                        {spec.label}
                                    </div>
                                    <div className="w-2/3 py-4 px-6 text-stone-700 font-medium">
                                        {spec.value}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative h-full min-h-[400px]">
                        <div className="absolute inset-0 bg-forest-green/5 rounded-2xl transform rotate-3"></div>
                        <img
                            src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                            alt="Coffee Sacks"
                            className="relative rounded-2xl shadow-xl w-full h-full object-cover transform -rotate-2 hover:rotate-0 transition-transform duration-500"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TechnicalSpecs;
