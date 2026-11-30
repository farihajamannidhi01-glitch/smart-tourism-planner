import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../../api/axios';
import { toast } from 'react-toastify';

const TripPlanner = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const preselectedDestId = searchParams.get('destination_id') || '';
    const preselectedPkgId = searchParams.get('package_id') || '';

    // Data lists
    const [destinations, setDestinations] = useState([]);
    const [packages, setPackages] = useState([]);
    const [hotels, setHotels] = useState([]);
    const [transports, setTransports] = useState([]);
    const [loading, setLoading] = useState(true);

    // Form inputs state
    const [title, setTitle] = useState('');
    const [selectedDestination, setSelectedDestination] = useState(preselectedDestId);
    const [selectedPackage, setSelectedPackage] = useState(preselectedPkgId);
    const [selectedHotel, setSelectedHotel] = useState('');
    const [selectedTransport, setSelectedTransport] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [travelersCount, setTravelersCount] = useState(1);
    const [totalBudget, setTotalBudget] = useState(10000);
    const [notes, setNotes] = useState('');

    // Booking actions state
    const [isBookingStep, setIsBookingStep] = useState(false);
    const [saving, setSaving] = useState(false);

    // Budget math helper
    const [costs, setCosts] = useState({
        packageCost: 0,
        hotelCost: 0,
        transportCost: 0,
        totalCost: 0,
    });

    // 1. Fetch initial destinations list
    useEffect(() => {
        const fetchInitialData = async () => {
            try {
                const response = await api.get('/destinations');
                const destData = response.data.data || response.data;
                setDestinations(Array.isArray(destData) ? destData : []);
            } catch (error) {
                console.error('Error fetching destinations', error);
                toast.error('Failed to load destinations');
            } finally {
                setLoading(false);
            }
        };
        fetchInitialData();
    }, []);

    // 2. Fetch packages, hotels, transports when destination is changed
    useEffect(() => {
        if (!selectedDestination) {
            setPackages([]);
            setHotels([]);
            setTransports([]);
            setSelectedPackage('');
            setSelectedHotel('');
            setSelectedTransport('');
            return;
        }

        const fetchDestinationRelations = async () => {
            try {
                // Fetch destination detail which loads packages, hotels, and transports
                const response = await api.get(`/destinations/${selectedDestination}`);
                const data = response.data;
                setPackages(data.packages || []);
                setHotels(data.hotels || []);
                setTransports(data.transports || []);

                // Set preselected package if provided in search params
                if (preselectedPkgId && data.packages) {
                    const matchedPkg = data.packages.find(p => p.id === Number(preselectedPkgId));
                    if (matchedPkg) setSelectedPackage(preselectedPkgId);
                }
            } catch (error) {
                console.error('Error fetching destination resources', error);
                toast.error('Failed to load details for this destination');
            }
        };
        fetchDestinationRelations();
    }, [selectedDestination, preselectedPkgId]);

    // 3. Recalculate estimated budget
    useEffect(() => {
        let pkgCost = 0;
        let htlCost = 0;
        let transCost = 0;

        // Calculate days duration
        let durationDays = 1;
        if (startDate && endDate) {
            const start = new Date(startDate);
            const end = new Date(endDate);
            const diffTime = Math.abs(end - start);
            durationDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
        }

        // Package Price
        if (selectedPackage) {
            const pkg = packages.find(p => p.id === Number(selectedPackage));
            if (pkg) {
                pkgCost = pkg.price * travelersCount;
            }
        }

        // Hotel Price
        if (selectedHotel) {
            const hotel = hotels.find(h => h.id === Number(selectedHotel));
            if (hotel) {
                // Assuming 1 room for every 2 travelers
                const roomsCount = Math.ceil(travelersCount / 2);
                htlCost = hotel.price_per_night * durationDays * roomsCount;
            }
        }

        // Transport Price
        if (selectedTransport) {
            const trans = transports.find(t => t.id === Number(selectedTransport));
            if (trans) {
                transCost = trans.price * travelersCount;
            }
        }

        const totalCost = pkgCost + htlCost + transCost;

        setCosts({
            packageCost: pkgCost,
            hotelCost: htlCost,
            transportCost: transCost,
            totalCost: totalCost
        });
    }, [selectedPackage, selectedHotel, selectedTransport, travelersCount, startDate, endDate, packages, hotels, transports]);

    const handleCreateTrip = async (e) => {
        e.preventDefault();
        if (!title.trim() || !selectedDestination || !startDate || !endDate) {
            toast.error('Please fill in all required fields');
            return;
        }

        setSaving(true);
        try {
            // 1. Create Trip Record
            const tripResponse = await api.post('/trips', {
                title,
                destination_id: selectedDestination,
                package_id: selectedPackage || null,
                start_date: startDate,
                end_date: endDate,
                total_budget: totalBudget,
                travelers_count: travelersCount,
                notes: notes || null
            });
            const trip = tripResponse.data;

            // 2. If user chose packages, hotels, or transports, create corresponding Booking
            if (selectedPackage || selectedHotel || selectedTransport) {
                await api.post('/bookings', {
                    trip_id: trip.id,
                    package_id: selectedPackage || null,
                    hotel_id: selectedHotel || null,
                    transport_id: selectedTransport || null,
                    total_price: costs.totalCost,
                    travelers_count: travelersCount,
                    check_in_date: startDate,
                    check_out_date: endDate,
                    special_requests: notes || null
                });
                toast.success('Trip and Booking created successfully!');
            } else {
                toast.success('Trip planned successfully!');
            }

            navigate('/tourist/dashboard');
        } catch (error) {
            console.error('Error planning trip', error);
            toast.error(error.response?.data?.message || 'Failed to save trip plan');
        } finally {
            setSaving(false);
        }
    };

    const isOverBudget = costs.totalCost > totalBudget;

    return (
        <div className="section-container page-padding">
            <header className="page-header text-center mb-10">
                <h1 className="hero-title text-center">Smart Trip Planner</h1>
                <p className="section-subtitle text-center">Plan your itinerary, choose travel options, and calculate budgets interactively</p>
            </header>

            {loading ? (
                <div className="flex-center py-20">
                    <div className="spinner"></div>
                </div>
            ) : (
                <form onSubmit={handleCreateTrip} className="grid grid-3 gap-8">
                    {/* Left: Input Parameters (2 Columns) */}
                    <div className="col-span-2 space-y-6">
                        <div className="card-glass p-8">
                            <h2 className="text-xl font-bold mb-6 text-teal">1. Basic Trip Details</h2>
                            <div className="form-group">
                                <label>Trip Title / Occasion *</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="e.g. Winter Sea Holiday 2026"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="grid grid-2 gap-6">
                                <div className="form-group">
                                    <label>Destination *</label>
                                    <select
                                        className="form-control"
                                        value={selectedDestination}
                                        onChange={(e) => setSelectedDestination(e.target.value)}
                                        required
                                    >
                                        <option value="">Select a Destination</option>
                                        {destinations.map(d => (
                                            <option key={d.id} value={d.id}>{d.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label>Total Budget ($) *</label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        value={totalBudget}
                                        onChange={(e) => setTotalBudget(Number(e.target.value))}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="grid grid-3 gap-4">
                                <div className="form-group">
                                    <label>Start Date *</label>
                                    <input
                                        type="date"
                                        className="form-control"
                                        value={startDate}
                                        onChange={(e) => setStartDate(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>End Date *</label>
                                    <input
                                        type="date"
                                        className="form-control"
                                        value={endDate}
                                        onChange={(e) => setEndDate(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Travelers *</label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        min="1"
                                        value={travelersCount}
                                        onChange={(e) => setTravelersCount(Number(e.target.value))}
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        {selectedDestination && (
                            <motion.div
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="card-glass p-8"
                            >
                                <h2 className="text-xl font-bold mb-6 text-teal">2. Select Travel Resources (Optional Bookings)</h2>
                                
                                <div className="form-group">
                                    <label>Special Travel Package</label>
                                    <select
                                        className="form-control"
                                        value={selectedPackage}
                                        onChange={(e) => {
                                            setSelectedPackage(e.target.value);
                                            // Reset hotel & transport if package includes them
                                            if (e.target.value) {
                                                setSelectedHotel('');
                                                setSelectedTransport('');
                                            }
                                        }}
                                    >
                                        <option value="">No Package (Self Planned)</option>
                                        {packages.map(p => (
                                            <option key={p.id} value={p.id}>{p.name} (${p.price}/person)</option>
                                        ))}
                                    </select>
                                    <span className="text-xs text-muted mt-1 block">Selecting a package handles complete guided tours</span>
                                </div>

                                {!selectedPackage && (
                                    <div className="grid grid-2 gap-6 border-t border-navy-3 pt-6 mt-6">
                                        <div className="form-group">
                                            <label>Select Hotel Recommendation</label>
                                            <select
                                                className="form-control"
                                                value={selectedHotel}
                                                onChange={(e) => setSelectedHotel(e.target.value)}
                                            >
                                                <option value="">No Hotel Booking</option>
                                                {hotels.map(h => (
                                                    <option key={h.id} value={h.id}>{h.name} (${h.price_per_night}/night)</option>
                                                ))}
                                            </select>
                                        </div>

                                        <div className="form-group">
                                            <label>Select Transport Option</label>
                                            <select
                                                className="form-control"
                                                value={selectedTransport}
                                                onChange={(e) => setSelectedTransport(e.target.value)}
                                            >
                                                <option value="">No Transport Booking</option>
                                                {transports.map(t => (
                                                    <option key={t.id} value={t.id}>{t.provider_name} ({t.type.toUpperCase()}) - ${t.price}/person</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                )}

                                <div className="form-group mt-6">
                                    <label>Special Requests / Notes</label>
                                    <textarea
                                        rows="3"
                                        className="form-control"
                                        placeholder="Add flight requests, food preferences, hotel room choices..."
                                        value={notes}
                                        onChange={(e) => setNotes(e.target.value)}
                                    ></textarea>
                                </div>
                            </motion.div>
                        )}
                    </div>

                    {/* Right: Dynamic Budget Calculator Sidebar (1 Column) */}
                    <div className="col-span-1">
                        <div className="card-glass p-6 sticky top-6">
                            <h3 className="text-lg font-bold mb-6 text-gold">💵 Real-time Budget Calculator</h3>
                            
                            <div className="space-y-4 mb-6">
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted">Target Budget:</span>
                                    <span className="font-semibold text-white">${totalBudget}</span>
                                </div>
                                <hr className="border-navy-3" />
                                
                                {costs.packageCost > 0 && (
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted">Travel Package:</span>
                                        <span className="text-white">${costs.packageCost}</span>
                                    </div>
                                )}
                                
                                {costs.hotelCost > 0 && (
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted">Hotel Stay:</span>
                                        <span className="text-white">${costs.hotelCost}</span>
                                    </div>
                                )}

                                {costs.transportCost > 0 && (
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted">Transport Cost:</span>
                                        <span className="text-white">${costs.transportCost}</span>
                                    </div>
                                )}

                                <hr className="border-navy-3" />
                                <div className="flex justify-between items-center py-2">
                                    <span className="font-bold text-white">Estimated Cost:</span>
                                    <span className={`text-xl font-extrabold ${isOverBudget ? 'text-red-500' : 'text-teal'}`}>
                                        ${costs.totalCost}
                                    </span>
                                </div>
                            </div>

                            {/* Budget Status Warnings */}
                            <AnimatePresence>
                                {isOverBudget && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        className="budget-warning-alert mb-6"
                                    >
                                        ⚠️ <strong>Over Budget!</strong> Est. Cost exceeds your budget by <strong>${costs.totalCost - totalBudget}</strong>. Consider choosing budget hotels or transports.
                                    </motion.div>
                                )}
                                
                                {!isOverBudget && costs.totalCost > 0 && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="budget-success-alert mb-6"
                                    >
                                        ✓ <strong>Within Budget!</strong> You have <strong>${totalBudget - costs.totalCost}</strong> remaining for food and shopping.
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <button
                                type="submit"
                                className={`btn w-full ${isOverBudget ? 'btn-gold' : 'btn-teal'}`}
                                disabled={saving}
                            >
                                {saving ? 'Saving Plan...' : 'Save & Book Trip'}
                            </button>
                        </div>
                    </div>
                </form>
            )}
        </div>
    );
};

export default TripPlanner;
