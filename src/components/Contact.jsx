import React, { useRef, useState } from 'react';
import { Mail, Phone, MapPin, Send, Loader2 } from 'lucide-react';
import emailjs from '@emailjs/browser';
import Map from './Map';

const Contact = () => {
    const form = useRef();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null);

    const sendEmail = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus(null);

        // Replace these with your actual EmailJS service, template, and public key
        emailjs.sendForm(
            import.meta.env.VITE_EMAILJS_SERVICE_ID,
            import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
            form.current,
            import.meta.env.VITE_EMAILJS_PUBLIC_KEY
        )
            .then((result) => {
                console.log(result.text);
                setSubmitStatus('success');
                setIsSubmitting(false);
                form.current.reset();
                setTimeout(() => setSubmitStatus(null), 5000);
            }, (error) => {
                console.log(error.text);
                setSubmitStatus('error');
                setIsSubmitting(false);
            });
    };

    return (
        <section id="contact" className="py-24 bg-forest-green text-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="absolute top-0 left-0 w-64 h-64 bg-rich-gold rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-rich-gold rounded-full blur-3xl transform translate-x-1/3 translate-y-1/3"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
                            Start Your <br />
                            <span className="text-rich-gold">Partnership</span>
                        </h2>
                        <p className="text-gray-300 text-lg mb-10 leading-relaxed">
                            Whether you're looking for a sample or ready to book a container, our team is here to assist you. We export worldwide.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-white/10 rounded-lg">
                                    <Phone className="w-6 h-6 text-rich-gold" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">WhatsApp / Phone</h3>
                                    <p className="text-gray-300">+251 91 123 4567</p>
                                    <p className="text-sm text-gray-400 mt-1">Available Mon-Fri, 9am - 5pm EAT</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-white/10 rounded-lg">
                                    <Mail className="w-6 h-6 text-rich-gold" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">Email</h3>
                                    <p className="text-gray-300">exports@gujihighlands.com</p>
                                    <p className="text-sm text-gray-400 mt-1">We respond within 24 hours</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-white/10 rounded-lg">
                                    <MapPin className="w-6 h-6 text-rich-gold" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">Farm Location</h3>
                                    <p className="text-gray-300">Kercha District, Guji Zone</p>
                                    <p className="text-gray-300">Oromia Region, Ethiopia</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl p-8 shadow-2xl">
                        <form ref={form} onSubmit={sendEmail} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-stone-700 mb-2">Name</label>
                                    <input
                                        type="text"
                                        name="user_name"
                                        required
                                        className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-forest-green focus:ring-1 focus:ring-forest-green outline-none transition-colors text-stone-800"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-stone-700 mb-2">Company</label>
                                    <input
                                        type="text"
                                        name="company"
                                        className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-forest-green focus:ring-1 focus:ring-forest-green outline-none transition-colors text-stone-800"
                                        placeholder="Roastery Name"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-stone-700 mb-2">Email</label>
                                    <input
                                        type="email"
                                        name="user_email"
                                        required
                                        className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-forest-green focus:ring-1 focus:ring-forest-green outline-none transition-colors text-stone-800"
                                        placeholder="john@example.com"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-stone-700 mb-2">Volume Needed</label>
                                    <select
                                        name="volume"
                                        className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-forest-green focus:ring-1 focus:ring-forest-green outline-none transition-colors text-stone-800 bg-white"
                                    >
                                        <option value="Sample Request">Sample Request</option>
                                        <option value="1-10 Bags">1-10 Bags</option>
                                        <option value="10-50 Bags">10-50 Bags</option>
                                        <option value="Full Container">Full Container (320 Bags)</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-stone-700 mb-2">Message</label>
                                <textarea
                                    name="message"
                                    required
                                    rows="4"
                                    className="w-full px-4 py-3 rounded-lg border border-stone-200 focus:border-forest-green focus:ring-1 focus:ring-forest-green outline-none transition-colors text-stone-800"
                                    placeholder="Tell us about your requirements..."
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-forest-green text-white font-bold py-4 rounded-lg hover:bg-green-900 transition-colors duration-300 flex items-center justify-center gap-2 shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? (
                                    <>
                                        Sending...
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                    </>
                                ) : (
                                    <>
                                        Send Message
                                        <Send className="w-5 h-5" />
                                    </>
                                )}
                            </button>

                            {submitStatus === 'success' && (
                                <div className="p-4 bg-green-50 text-green-700 rounded-lg text-center font-medium animate-fade-in">
                                    Message sent successfully! We'll be in touch soon.
                                </div>
                            )}

                            {submitStatus === 'error' && (
                                <div className="p-4 bg-red-50 text-red-700 rounded-lg text-center font-medium animate-fade-in">
                                    Failed to send message. Please check your connection or try again later.
                                </div>
                            )}
                        </form>
                    </div>
                </div>

                {/* Apple Map */}
                <div className="mt-16">
                    <h3 className="text-2xl font-serif font-bold mb-6 text-center">Visit Our Farm</h3>
                    <Map />
                </div>
            </div>
        </section>
    );
};

export default Contact;
