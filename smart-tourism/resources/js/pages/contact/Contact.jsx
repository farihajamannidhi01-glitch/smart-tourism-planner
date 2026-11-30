import React, { useState } from 'react';
import { motion } from 'framer-motion';
import api from '../../api/axios';
import { toast } from 'react-toastify';

const Contact = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [subject, setSubject] = useState('');
    const [message, setMessage] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!name || !email || !subject || !message) {
            toast.error('Please fill in all fields');
            return;
        }

        setSubmitting(true);
        try {
            await api.post('/contact', { name, email, subject, message });
            toast.success('Your message has been sent successfully! We will contact you soon.');
            setName('');
            setEmail('');
            setSubject('');
            setMessage('');
        } catch (error) {
            console.error('Error submitting contact form', error);
            toast.error('Failed to send message. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="section-container page-padding">
            <header className="page-header text-center mb-10">
                <h1 className="hero-title text-center">Contact Customer Support</h1>
                <p className="section-subtitle text-center">Get in touch with our travel advisors and administrators</p>
            </header>

            <div className="grid grid-2 gap-8 max-w-4xl mx-auto">
                {/* Contact Info */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="card-glass p-8 flex flex-col justify-between"
                >
                    <div>
                        <h2 className="text-xl font-bold mb-6 text-teal">Get in Touch</h2>
                        <p className="text-muted mb-6 leading-relaxed">
                            Have questions about our travel packages, budget planner, custom itineraries, or local community tour groups? Write us a message and our support team will reply within 24 hours.
                        </p>

                        <div className="space-y-4 text-sm text-muted">
                            <div className="flex items-center gap-3">
                                <span className="text-teal text-lg">📍</span>
                                <span>12/A, Dhanmondi, Dhaka, Bangladesh</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-teal text-lg">📞</span>
                                <span>+880 1700-000001</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-teal text-lg">✉</span>
                                <span>support@smarttourists.com</span>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-navy-3 pt-6 mt-6">
                        <p className="text-xs text-muted">
                            Operating Hours: Sunday to Thursday, 9:00 AM — 6:00 PM.
                        </p>
                    </div>
                </motion.div>

                {/* Contact Form */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="card-glass p-8"
                >
                    <h2 className="text-xl font-bold mb-6 text-gold">Send Message</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="form-group">
                            <label>Your Name</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Rahim Uddin"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                className="form-control"
                                placeholder="rahim@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Subject</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Booking Enquiry / Help"
                                value={subject}
                                onChange={(e) => setSubject(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Message Content</label>
                            <textarea
                                rows="4"
                                className="form-control"
                                placeholder="Describe your request in detail..."
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                required
                            ></textarea>
                        </div>
                        <button
                            type="submit"
                            className="btn btn-teal w-full"
                            disabled={submitting}
                        >
                            {submitting ? 'Sending...' : 'Send Message'}
                        </button>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default Contact;
