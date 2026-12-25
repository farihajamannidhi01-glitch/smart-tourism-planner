import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../../api/axios';
import { toast } from 'react-toastify';

const getTodayLocalISO = () => new Date().toLocaleDateString('en-CA');

const TripPlanner = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const preselectedDestId = searchParams.get('destination_id') || '';
    const preselectedPkgId = searchParams.get('package_id') || '';

    const todayStr = getTodayLocalISO();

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

    // Validation & notification state
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});
    const [statusNotice, setStatusNotice] = useState(null);
    const [saving, setSaving] = useState(false);

    // Field refs for moving focus to first invalid field on submit
    const fieldRefs = {
        title: useRef(null),
        destination_id: useRef(null),
        start_date: useRef(null),
        end_date: useRef(null),
        travelers_count: useRef(null),
        total_budget: useRef(null),
        notes: useRef(null),
    };

    // Budget math helper
    const [costs, setCosts] = useState({
        packageCost: 0,
        hotelCost: 0,
        transportCost: 0,
        totalCost: 0,
        durationDays: 1,
    });

    // 1. Fetch initial destinations list via Axios
    useEffect(() => {
        const fetchInitialData = async () => {
            try {
                const response = await api.get('/destinations');
                const destData = response.data.data || response.data;
                setDestinations(Array.isArray(destData) ? destData : []);
            } catch (error) {
                console.error('Error fetching destinations', error);
                const msg = 'Failed to load destinations. Please refresh the page.';
                setStatusNotice({ type: 'error', message: msg });
                toast.error(msg);
            } finally {
                setLoading(false);
            }
        };
        fetchInitialData();
    }, []);

    // 2. Fetch packages, hotels, transports when destination changes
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
                const response = await api.get(`/destinations/${selectedDestination}`);
                const data = response.data;
                setPackages(data.packages || []);
                setHotels(data.hotels || []);
                setTransports(data.transports || []);

                if (preselectedPkgId && data.packages) {
                    const matchedPkg = data.packages.find((p) => p.id === Number(preselectedPkgId));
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
        let durationDays = 1;

        const safeTravelers = Math.max(1, Number(travelersCount) || 1);

        if (startDate && endDate) {
            const start = new Date(startDate);
            const end = new Date(endDate);
            if (end > start) {
                const diffTime = end - start;
                durationDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
            }
        }

        if (selectedPackage) {
            const pkg = packages.find((p) => p.id === Number(selectedPackage));
            if (pkg) {
                pkgCost = Number(pkg.price || 0) * safeTravelers;
            }
        }

        if (selectedHotel) {
            const hotel = hotels.find((h) => h.id === Number(selectedHotel));
            if (hotel) {
                const roomsCount = Math.ceil(safeTravelers / 2);
                htlCost = Number(hotel.price_per_night || 0) * durationDays * roomsCount;
            }
        }

        if (selectedTransport) {
            const trans = transports.find((t) => t.id === Number(selectedTransport));
            if (trans) {
                transCost = Number(trans.price || 0) * safeTravelers;
            }
        }

        setCosts({
            packageCost: pkgCost,
            hotelCost: htlCost,
            transportCost: transCost,
            totalCost: pkgCost + htlCost + transCost,
            durationDays,
        });
    }, [selectedPackage, selectedHotel, selectedTransport, travelersCount, startDate, endDate, packages, hotels, transports]);

    // Field-level and form-level validation
    const validateField = (fieldName, values = {}) => {
        const currentTitle = values.title ?? title;
        const currentDest = values.destination_id ?? selectedDestination;
        const currentStart = values.start_date ?? startDate;
        const currentEnd = values.end_date ?? endDate;
        const currentTravelers = values.travelers_count ?? travelersCount;
        const currentBudget = values.total_budget ?? totalBudget;
        const currentNotes = values.notes ?? notes;

        switch (fieldName) {
            case 'title': {
                const trimmed = String(currentTitle).trim();
                if (!trimmed) return 'Please enter a trip title.';
                if (trimmed.length < 3) return 'Trip title must be at least 3 characters.';
                if (trimmed.length > 255) return 'Trip title must be 255 characters or less.';
                return '';
            }
            case 'destination_id':
                if (!currentDest) return 'Please select a destination.';
                return '';
            case 'start_date':
                if (!currentStart) return 'Please choose a start date.';
                if (currentStart < todayStr) return 'Start date must be today or a future date.';
                return '';
            case 'end_date':
                if (!currentEnd) return 'Please choose an end date.';
                if (currentStart && currentEnd <= currentStart) {
                    return 'End date must be after the start date.';
                }
                return '';
            case 'travelers_count': {
                const count = Number(currentTravelers);
                if (currentTravelers === '' || !Number.isInteger(count) || count < 1) {
                    return 'Travelers count must be a whole number of at least 1.';
                }
                return '';
            }
            case 'total_budget': {
                const budget = Number(currentBudget);
                if (currentBudget === '' || Number.isNaN(budget) || budget < 0) {
                    return 'Total budget must be 0 or greater.';
                }
                return '';
            }
            case 'notes':
                if (String(currentNotes).length > 2000) {
                    return 'Notes must be 2000 characters or less.';
                }
                return '';
            default:
                return '';
        }
    };

    const validateAll = () => {
        const fields = [
            'title',
            'destination_id',
            'start_date',
            'end_date',
            'travelers_count',
            'total_budget',
            'notes',
        ];
        const nextErrors = {};
        const nextTouched = {};

        for (const field of fields) {
            nextTouched[field] = true;
            const err = validateField(field);
            if (err) nextErrors[field] = err;
        }

        setTouched((prev) => ({ ...prev, ...nextTouched }));
        setErrors(nextErrors);
        return { isValid: Object.keys(nextErrors).length === 0, nextErrors };
    };

    const handleBlur = (fieldName) => {
        setTouched((prev) => ({ ...prev, [fieldName]: true }));
        const msg = validateField(fieldName);
        setErrors((prev) => {
            const next = { ...prev };
            if (msg) next[fieldName] = msg;
            else delete next[fieldName];
            return next;
        });
    };

    const clearFieldErrorIfValid = (fieldName, overrideValues) => {
        if (!errors[fieldName] && !touched[fieldName]) return;
        const msg = validateField(fieldName, overrideValues);
        setErrors((prev) => {
            const next = { ...prev };
            if (!msg) delete next[fieldName];
            else if (touched[fieldName]) next[fieldName] = msg;
            return next;
        });
    };

    const handleCreateTrip = async (e) => {
        e.preventDefault();
        setStatusNotice(null);

        const { isValid, nextErrors } = validateAll();
        if (!isValid) {
            const firstInvalidKey = Object.keys(nextErrors)[0];
            fieldRefs[firstInvalidKey]?.current?.focus();
            const message = nextErrors[firstInvalidKey] || 'Please fix the highlighted form errors.';
            setStatusNotice({ type: 'error', message });
            toast.error(message);
            return;
        }

        setSaving(true);
        try {
            const numericTravelers = Number(travelersCount);
            const numericBudget = Number(totalBudget);

            // 1. Send Trip data to Laravel API via Axios
            const tripResponse = await api.post('/trips', {
                title: title.trim(),
                destination_id: Number(selectedDestination),
                package_id: selectedPackage ? Number(selectedPackage) : null,
                start_date: startDate,
                end_date: endDate,
                total_budget: numericBudget,
                travelers_count: numericTravelers,
                notes: notes.trim() || null,
            });
            const trip = tripResponse.data;

            // 2. If user chose packages, hotels, or transports, create Booking via Axios
            if (selectedPackage || selectedHotel || selectedTransport) {
                await api.post('/bookings', {
                    trip_id: trip.id,
                    package_id: selectedPackage ? Number(selectedPackage) : null,
                    hotel_id: selectedHotel ? Number(selectedHotel) : null,
                    transport_id: selectedTransport ? Number(selectedTransport) : null,
                    total_price: costs.totalCost,
                    travelers_count: numericTravelers,
                    check_in_date: startDate,
                    check_out_date: endDate,
                    special_requests: notes.trim() || null,
                });
                const successMsg = 'Trip and Booking created successfully!';
                setStatusNotice({ type: 'success', message: successMsg });
                toast.success(successMsg);
            } else {
                const successMsg = 'Trip planned and saved successfully!';
                setStatusNotice({ type: 'success', message: successMsg });
                toast.success(successMsg);
            }

            setTimeout(() => {
                navigate('/tourist/dashboard?tab=trips');
            }, 900);
        } catch (error) {
            console.error('Error planning trip', error);
            const serverErrors = error.response?.data?.errors;
            if (serverErrors && typeof serverErrors === 'object') {
                const mappedErrors = {};
                Object.entries(serverErrors).forEach(([key, messages]) => {
                    if (Array.isArray(messages) && messages[0]) {
                        mappedErrors[key] = messages[0];
                    }
                });
                setErrors((prev) => ({ ...prev, ...mappedErrors }));
            }
            const errMsg = error.response?.data?.message || 'Failed to save trip plan. Please check your inputs.';
            setStatusNotice({ type: 'error', message: errMsg });
            toast.error(errMsg);
        } finally {
            setSaving(false);
        }
    };

    const numericBudget = Number(totalBudget) || 0;
    const isOverBudget = costs.totalCost > numericBudget;

    return (
        <section className="section-container trip-planner-page" aria-labelledby="trip-planner-heading">
            <header className="trip-planner-header">
                <span className="trip-planner-badge">Smart Travel Itinerary</span>
                <h1 id="trip-planner-heading" className="hero-title">Smart Trip Planner</h1>
                <p className="section-subtitle mb-0">
                    Plan your itinerary, choose travel options, calculate budgets, and book your trip directly.
                </p>
            </header>

            {loading ? (
                <div className="spinner-container" role="status" aria-live="polite">
                    <div className="spinner" aria-label="Loading destinations"></div>
                </div>
            ) : (
                <form
                    onSubmit={handleCreateTrip}
                    noValidate
                    aria-labelledby="trip-planner-heading"
                    className="trip-planner-grid"
                >
                    {/* Left: Trip Input Form Card */}
                    <div className="trip-form-stack">
                        <div className="trip-card">
                            <div className="trip-card-header">
                                <h2 className="trip-card-title">1. Trip Details &amp; Preferences</h2>
                                <span className="badge badge-teal">Required *</span>
                            </div>

                            {statusNotice && (
                                <div
                                    role={statusNotice.type === 'error' ? 'alert' : 'status'}
                                    aria-live="polite"
                                    className={`trip-notification ${
                                        statusNotice.type === 'error'
                                            ? 'trip-notification--error'
                                            : 'trip-notification--success'
                                    }`}
                                >
                                    <span aria-hidden="true">
                                        {statusNotice.type === 'error' ? '⚠' : '✓'}
                                    </span>
                                    <span>{statusNotice.message}</span>
                                </div>
                            )}

                            <div className="trip-field">
                                <label htmlFor="trip-title" className="form-label">
                                    <span>Trip Title <span className="trip-required" aria-hidden="true">*</span></span>
                                </label>
                                <input
                                    ref={fieldRefs.title}
                                    id="trip-title"
                                    name="title"
                                    type="text"
                                    className={`form-control ${errors.title ? 'error' : ''}`}
                                    placeholder="e.g. Cox's Bazar Winter Getaway 2026"
                                    value={title}
                                    maxLength={255}
                                    required
                                    aria-invalid={errors.title ? 'true' : 'false'}
                                    aria-describedby={errors.title ? 'trip-title-error' : undefined}
                                    onChange={(e) => {
                                        const val = e.target.value;
                                        setTitle(val);
                                        clearFieldErrorIfValid('title', { title: val });
                                    }}
                                    onBlur={() => handleBlur('title')}
                                />
                                {errors.title && (
                                    <span id="trip-title-error" className="form-error">
                                        Error: {errors.title}
                                    </span>
                                )}
                            </div>

                            <div className="trip-form-grid">
                                <div className="trip-field">
                                    <label htmlFor="trip-destination" className="form-label">
                                        <span>Destination <span className="trip-required" aria-hidden="true">*</span></span>
                                    </label>
                                    <select
                                        ref={fieldRefs.destination_id}
                                        id="trip-destination"
                                        name="destination_id"
                                        className={`form-control ${errors.destination_id ? 'error' : ''}`}
                                        value={selectedDestination}
                                        required
                                        aria-invalid={errors.destination_id ? 'true' : 'false'}
                                        aria-describedby={errors.destination_id ? 'trip-destination-error' : undefined}
                                        onChange={(e) => {
                                            const val = e.target.value;
                                            setSelectedDestination(val);
                                            clearFieldErrorIfValid('destination_id', { destination_id: val });
                                        }}
                                        onBlur={() => handleBlur('destination_id')}
                                    >
                                        <option value="" disabled>Select a Destination...</option>
                                        {destinations.map((d) => (
                                            <option key={d.id} value={d.id}>
                                                {d.name}{d.location ? ` (${d.location})` : ''}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.destination_id && (
                                        <span id="trip-destination-error" className="form-error">
                                            Error: {errors.destination_id}
                                        </span>
                                    )}
                                </div>

                                <div className="trip-field">
                                    <label htmlFor="trip-budget" className="form-label">
                                        <span>Total Budget ($) <span className="trip-required" aria-hidden="true">*</span></span>
                                    </label>
                                    <input
                                        ref={fieldRefs.total_budget}
                                        id="trip-budget"
                                        name="total_budget"
                                        type="number"
                                        min="0"
                                        step="any"
                                        className={`form-control ${errors.total_budget ? 'error' : ''}`}
                                        value={totalBudget}
                                        required
                                        aria-invalid={errors.total_budget ? 'true' : 'false'}
                                        aria-describedby={errors.total_budget ? 'trip-budget-error' : undefined}
                                        onChange={(e) => {
                                            const val = e.target.value;
                                            setTotalBudget(val === '' ? '' : Number(val));
                                            clearFieldErrorIfValid('total_budget', { total_budget: val });
                                        }}
                                        onBlur={() => handleBlur('total_budget')}
                                    />
                                    {errors.total_budget && (
                                        <span id="trip-budget-error" className="form-error">
                                            Error: {errors.total_budget}
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="trip-form-grid trip-form-grid--3">
                                <div className="trip-field">
                                    <label htmlFor="trip-start-date" className="form-label">
                                        <span>Start Date <span className="trip-required" aria-hidden="true">*</span></span>
                                    </label>
                                    <input
                                        ref={fieldRefs.start_date}
                                        id="trip-start-date"
                                        name="start_date"
                                        type="date"
                                        min={todayStr}
                                        className={`form-control ${errors.start_date ? 'error' : ''}`}
                                        value={startDate}
                                        required
                                        aria-invalid={errors.start_date ? 'true' : 'false'}
                                        aria-describedby={errors.start_date ? 'trip-start-date-error' : undefined}
                                        onChange={(e) => {
                                            const val = e.target.value;
                                            setStartDate(val);
                                            clearFieldErrorIfValid('start_date', { start_date: val });
                                            if (endDate) {
                                                clearFieldErrorIfValid('end_date', { start_date: val, end_date: endDate });
                                            }
                                        }}
                                        onBlur={() => handleBlur('start_date')}
                                    />
                                    {errors.start_date && (
                                        <span id="trip-start-date-error" className="form-error">
                                            Error: {errors.start_date}
                                        </span>
                                    )}
                                </div>

                                <div className="trip-field">
                                    <label htmlFor="trip-end-date" className="form-label">
                                        <span>End Date <span className="trip-required" aria-hidden="true">*</span></span>
                                    </label>
                                    <input
                                        ref={fieldRefs.end_date}
                                        id="trip-end-date"
                                        name="end_date"
                                        type="date"
                                        min={startDate || todayStr}
                                        className={`form-control ${errors.end_date ? 'error' : ''}`}
                                        value={endDate}
                                        required
                                        aria-invalid={errors.end_date ? 'true' : 'false'}
                                        aria-describedby={errors.end_date ? 'trip-end-date-error' : undefined}
                                        onChange={(e) => {
                                            const val = e.target.value;
                                            setEndDate(val);
                                            clearFieldErrorIfValid('end_date', { end_date: val });
                                        }}
                                        onBlur={() => handleBlur('end_date')}
                                    />
                                    {errors.end_date && (
                                        <span id="trip-end-date-error" className="form-error">
                                            Error: {errors.end_date}
                                        </span>
                                    )}
                                </div>

                                <div className="trip-field">
                                    <label htmlFor="trip-travelers" className="form-label">
                                        <span>Travelers Count <span className="trip-required" aria-hidden="true">*</span></span>
                                    </label>
                                    <input
                                        ref={fieldRefs.travelers_count}
                                        id="trip-travelers"
                                        name="travelers_count"
                                        type="number"
                                        min="1"
                                        step="1"
                                        className={`form-control ${errors.travelers_count ? 'error' : ''}`}
                                        value={travelersCount}
                                        required
                                        aria-invalid={errors.travelers_count ? 'true' : 'false'}
                                        aria-describedby={errors.travelers_count ? 'trip-travelers-error' : undefined}
                                        onChange={(e) => {
                                            const val = e.target.value;
                                            setTravelersCount(val === '' ? '' : Number(val));
                                            clearFieldErrorIfValid('travelers_count', { travelers_count: val });
                                        }}
                                        onBlur={() => handleBlur('travelers_count')}
                                    />
                                    {errors.travelers_count && (
                                        <span id="trip-travelers-error" className="form-error">
                                            Error: {errors.travelers_count}
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="trip-field mt-2">
                                <label htmlFor="trip-notes" className="form-label">
                                    <span>Notes / Special Requests</span>
                                </label>
                                <textarea
                                    ref={fieldRefs.notes}
                                    id="trip-notes"
                                    name="notes"
                                    rows="3"
                                    maxLength={2000}
                                    className={`form-control trip-textarea ${errors.notes ? 'error' : ''}`}
                                    placeholder="Add flight preferences, dietary needs, accessible room requests, or itinerary notes..."
                                    value={notes}
                                    aria-invalid={errors.notes ? 'true' : 'false'}
                                    aria-describedby={errors.notes ? 'trip-notes-error' : 'trip-notes-hint'}
                                    onChange={(e) => {
                                        const val = e.target.value;
                                        setNotes(val);
                                        clearFieldErrorIfValid('notes', { notes: val });
                                    }}
                                    onBlur={() => handleBlur('notes')}
                                ></textarea>
                                <span id="trip-notes-hint" className="form-hint">
                                    Optional — saved with your trip plan and any attached bookings.
                                </span>
                                {errors.notes && (
                                    <span id="trip-notes-error" className="form-error">
                                        Error: {errors.notes}
                                    </span>
                                )}
                            </div>
                        </div>

                        {selectedDestination && (
                            <motion.div
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="trip-card"
                            >
                                <div className="trip-card-header">
                                    <h2 className="trip-card-title">2. Select Travel Resources (Optional)</h2>
                                    <span className="badge badge-gold">Auto-calculates cost</span>
                                </div>

                                <div className="trip-field">
                                    <label htmlFor="trip-package" className="form-label">
                                        <span>Special Travel Package</span>
                                    </label>
                                    <select
                                        id="trip-package"
                                        name="package_id"
                                        className="form-control"
                                        value={selectedPackage}
                                        onChange={(e) => {
                                            setSelectedPackage(e.target.value);
                                            if (e.target.value) {
                                                setSelectedHotel('');
                                                setSelectedTransport('');
                                            }
                                        }}
                                    >
                                        <option value="">No Package (Self Planned)</option>
                                        {packages.map((p) => (
                                            <option key={p.id} value={p.id}>
                                                {p.name} (${p.price}/person)
                                            </option>
                                        ))}
                                    </select>
                                    <span className="form-hint">
                                        Selecting a package covers guided tours, stay, and transport.
                                    </span>
                                </div>

                                {!selectedPackage && (
                                    <div className="trip-form-grid border-t pt-6 mt-4">
                                        <div className="trip-field">
                                            <label htmlFor="trip-hotel" className="form-label">
                                                <span>Hotel Recommendation</span>
                                            </label>
                                            <select
                                                id="trip-hotel"
                                                name="hotel_id"
                                                className="form-control"
                                                value={selectedHotel}
                                                onChange={(e) => setSelectedHotel(e.target.value)}
                                            >
                                                <option value="">No Hotel Booking</option>
                                                {hotels.map((h) => (
                                                    <option key={h.id} value={h.id}>
                                                        {h.name} (${h.price_per_night}/night)
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div className="trip-field">
                                            <label htmlFor="trip-transport" className="form-label">
                                                <span>Transport Option</span>
                                            </label>
                                            <select
                                                id="trip-transport"
                                                name="transport_id"
                                                className="form-control"
                                                value={selectedTransport}
                                                onChange={(e) => setSelectedTransport(e.target.value)}
                                            >
                                                <option value="">No Transport Booking</option>
                                                {transports.map((t) => (
                                                    <option key={t.id} value={t.id}>
                                                        {t.provider_name} ({String(t.type || '').toUpperCase()}) - ${t.price}/person
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        )}
                    </div>

                    {/* Right: Summary & Booking Sidebar Card */}
                    <aside aria-label="Trip Budget Summary">
                        <div className="trip-card trip-card--sticky">
                            <div className="trip-card-header">
                                <h2 className="trip-card-title trip-card-title--gold">Budget Calculator</h2>
                                <span className="badge badge-teal">{costs.durationDays} {costs.durationDays === 1 ? 'Day' : 'Days'}</span>
                            </div>

                            <div className="trip-summary-list">
                                <div className="trip-summary-row">
                                    <span className="text-muted">Target Budget</span>
                                    <span className="font-semibold text-white">${numericBudget.toLocaleString()}</span>
                                </div>
                                <div className="trip-summary-row">
                                    <span className="text-muted">Travelers</span>
                                    <span className="font-semibold text-white">{Number(travelersCount) || 1}</span>
                                </div>

                                <hr className="trip-divider" />

                                {costs.packageCost > 0 && (
                                    <div className="trip-summary-row">
                                        <span className="text-muted">Travel Package</span>
                                        <span className="text-white">${costs.packageCost.toLocaleString()}</span>
                                    </div>
                                )}

                                {costs.hotelCost > 0 && (
                                    <div className="trip-summary-row">
                                        <span className="text-muted">Hotel Stay</span>
                                        <span className="text-white">${costs.hotelCost.toLocaleString()}</span>
                                    </div>
                                )}

                                {costs.transportCost > 0 && (
                                    <div className="trip-summary-row">
                                        <span className="text-muted">Transport Cost</span>
                                        <span className="text-white">${costs.transportCost.toLocaleString()}</span>
                                    </div>
                                )}

                                <hr className="trip-divider" />

                                <div className="trip-summary-row">
                                    <span className="font-bold text-white">Estimated Cost</span>
                                    <span className={`trip-total-cost ${isOverBudget ? 'trip-total-cost--over' : ''}`}>
                                        ${costs.totalCost.toLocaleString()}
                                    </span>
                                </div>
                            </div>

                            <AnimatePresence>
                                {isOverBudget && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.96 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.96 }}
                                        className="budget-warning-alert"
                                        role="status"
                                    >
                                        <span aria-hidden="true">⚠</span>
                                        <span>
                                            <strong>Over Budget!</strong> Est. cost exceeds your budget by{' '}
                                            <strong>${(costs.totalCost - numericBudget).toLocaleString()}</strong>.
                                        </span>
                                    </motion.div>
                                )}

                                {!isOverBudget && costs.totalCost > 0 && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="budget-success-alert"
                                        role="status"
                                    >
                                        <span aria-hidden="true">✓</span>
                                        <span>
                                            <strong>Within Budget!</strong> You have{' '}
                                            <strong>${(numericBudget - costs.totalCost).toLocaleString()}</strong> remaining.
                                        </span>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <div className="trip-actions">
                                <button
                                    type="submit"
                                    className={`btn trip-submit-btn ${isOverBudget ? 'btn-gold' : 'btn-teal'}`}
                                    disabled={saving}
                                >
                                    {saving ? 'Saving Plan...' : 'Save & Book Trip'}
                                </button>
                            </div>
                        </div>
                    </aside>
                </form>
            )}
        </section>
    );
};

export default TripPlanner;
