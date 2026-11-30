import React, { useState } from 'react';
import { motion } from 'framer-motion';
import api from '../../api/axios';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';

const AITripPlanner = () => {
    const [form, setForm] = useState({
        destination: '',
        days: 3,
        budget: 'moderate',
        interests: []
    });
    const [loading, setLoading] = useState(false);
    const [itinerary, setItinerary] = useState(null);

    const interestsOptions = ['Nature', 'Culture', 'Adventure', 'Food', 'Relaxation', 'Shopping'];

    const handleInterestToggle = (interest) => {
        setForm(prev => {
            const list = prev.interests.includes(interest)
                ? prev.interests.filter(i => i !== interest)
                : [...prev.interests, interest];
            return { ...prev, interests: list };
        });
    };

    const handleGenerate = async (e) => {
        e.preventDefault();
        if (!form.destination) {
            toast.error('Please enter a destination');
            return;
        }

        setLoading(true);
        try {
            const res = await api.post('/ai-planner/generate', form);
            setItinerary(res.data);
            toast.success('Your AI Itinerary is ready!');
        } catch (error) {
            toast.error('Failed to generate itinerary');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="page-padding">
            <div className="page-header mb-10">
                <div className="section-container text-center">
                    <span className="badge badge-gold mb-3">🤖 Smart Tourism AI</span>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>AI Trip Planner</h1>
                    <p className="text-muted">Let our intelligent assistant create the perfect personalized itinerary for you.</p>
                </div>
            </div>

            <div className="section-container">
                {!itinerary ? (
                    <div className="card-glass p-8 max-w-2xl mx-auto">
                        <h2 className="text-xl font-bold mb-6 text-teal text-center">Tell us about your dream trip</h2>
                        <form onSubmit={handleGenerate} className="space-y-6">
                            <div className="form-group">
                                <label>Where do you want to go?</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="e.g. Cox's Bazar, Sylhet, Bali..."
                                    value={form.destination}
                                    onChange={e => setForm({ ...form, destination: e.target.value })}
                                />
                            </div>

                            <div className="grid grid-2 gap-6">
                                <div className="form-group">
                                    <label>Duration (Days)</label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        min="1" max="14"
                                        value={form.days}
                                        onChange={e => setForm({ ...form, days: e.target.value })}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Budget Level</label>
                                    <select
                                        className="form-control"
                                        value={form.budget}
                                        onChange={e => setForm({ ...form, budget: e.target.value })}
                                    >
                                        <option value="budget">Budget-friendly</option>
                                        <option value="moderate">Moderate</option>
                                        <option value="luxury">Luxury</option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Your Interests</label>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {interestsOptions.map(int => (
                                        <button
                                            key={int}
                                            type="button"
                                            onClick={() => handleInterestToggle(int)}
                                            className={`filter-chip ${form.interests.includes(int) ? 'active' : ''}`}
                                        >
                                            {int}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="btn btn-gold w-full mt-4"
                                disabled={loading}
                                style={{ height: '54px', fontSize: '1.1rem' }}
                            >
                                {loading ? '✨ Generating Magic...' : '✨ Generate My Itinerary'}
                            </button>
                        </form>
                    </div>
                ) : (
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-10">
                            <h2 className="text-3xl font-bold text-teal mb-3">{itinerary.summary}</h2>
                            <button className="btn btn-outline btn-sm" onClick={() => setItinerary(null)}>
                                🔄 Generate Another Trip
                            </button>
                        </div>

                        <div className="space-y-8">
                            {itinerary.itinerary.map((dayPlan) => (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    key={dayPlan.day}
                                    className="card-glass p-6"
                                >
                                    <h3 className="text-xl font-bold text-gold mb-4 border-b border-navy-3 pb-3">
                                        Day {dayPlan.day}: {dayPlan.title}
                                    </h3>
                                    
                                    <div className="space-y-6">
                                        {dayPlan.activities.map((act, idx) => (
                                            <div key={idx} className="flex gap-4">
                                                <div className="text-teal font-bold whitespace-nowrap pt-1 w-24">
                                                    {act.time}
                                                </div>
                                                <div className="border-l-2 border-navy-3 pl-4">
                                                    <h4 className="font-bold text-white text-lg">{act.title}</h4>
                                                    <p className="text-muted mt-1">{act.description}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                        
                        <div className="text-center mt-12 border-t border-navy-3 pt-8">
                            <h3 className="text-lg font-bold mb-4">Love this itinerary?</h3>
                            <div className="flex-center gap-4">
                                <Link to="/destinations" className="btn btn-teal">Find Places</Link>
                                <Link to="/hotels" className="btn btn-glass">Book Hotels</Link>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AITripPlanner;
