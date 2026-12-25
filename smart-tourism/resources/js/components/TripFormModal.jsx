import React, { useEffect, useId, useRef, useState } from 'react';
import api from '../api/axios';
import { toast } from 'react-toastify';

const TRIP_STATUSES = [
    { value: 'planned', label: 'Planned' },
    { value: 'ongoing', label: 'Ongoing' },
    { value: 'completed', label: 'Completed' },
    { value: 'cancelled', label: 'Cancelled' },
];

const formatDateInput = (value) => {
    if (!value) return '';
    return String(value).slice(0, 10);
};

const TripFormModal = ({ isOpen, trip = null, destinations = [], onClose, onSaved }) => {
    const dialogRef = useRef(null);
    const fieldRefs = useRef({});
    const baseId = useId();
    const titleId = `${baseId}-title`;

    const [values, setValues] = useState({
        title: '',
        destination_id: '',
        start_date: '',
        end_date: '',
        travelers_count: 1,
        total_budget: 0,
        status: 'planned',
        notes: '',
    });
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState('');

    useEffect(() => {
        if (!isOpen || !trip) return;
        setValues({
            title: trip.title || '',
            destination_id: trip.destination_id ? String(trip.destination_id) : '',
            start_date: formatDateInput(trip.start_date),
            end_date: formatDateInput(trip.end_date),
            travelers_count: trip.travelers_count ?? 1,
            total_budget: trip.total_budget ?? 0,
            status: trip.status || 'planned',
            notes: trip.notes || '',
        });
        setErrors({});
        setTouched({});
        setSubmitError('');
    }, [isOpen, trip]);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (isOpen && !dialog.open) {
            dialog.showModal();
        } else if (!isOpen && dialog.open) {
            dialog.close();
        }
    }, [isOpen]);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        const handleClose = () => {
            dialog.returnValue = '';
            onClose?.();
        };

        dialog.addEventListener('close', handleClose);

        let cleanupFallback = null;
        if (!('closedBy' in HTMLDialogElement.prototype)) {
            let pressedOutside = false;
            const isOutside = (e) => {
                const r = dialog.getBoundingClientRect();
                return (
                    e.clientX < r.left ||
                    e.clientX > r.right ||
                    e.clientY < r.top ||
                    e.clientY > r.bottom
                );
            };
            const onPointerDown = (e) => {
                pressedOutside = isOutside(e);
            };
            const onPointerUp = (e) => {
                if (pressedOutside && isOutside(e)) {
                    dialog.close();
                }
                pressedOutside = false;
            };
            dialog.addEventListener('pointerdown', onPointerDown);
            dialog.addEventListener('pointerup', onPointerUp);
            cleanupFallback = () => {
                dialog.removeEventListener('pointerdown', onPointerDown);
                dialog.removeEventListener('pointerup', onPointerUp);
            };
        }

        return () => {
            dialog.removeEventListener('close', handleClose);
            cleanupFallback?.();
        };
    }, [onClose]);

    const fieldId = (name) => `${baseId}-${name}`;
    const errorId = (name) => `${baseId}-${name}-error`;

    const validateField = (name, nextValues = values) => {
        switch (name) {
            case 'title': {
                const trimmed = String(nextValues.title || '').trim();
                if (!trimmed) return 'Please enter a trip title.';
                if (trimmed.length < 3) return 'Trip title must be at least 3 characters.';
                if (trimmed.length > 255) return 'Trip title must be 255 characters or less.';
                return '';
            }
            case 'destination_id':
                if (!nextValues.destination_id) return 'Please select a destination.';
                return '';
            case 'start_date':
                if (!nextValues.start_date) return 'Please choose a start date.';
                return '';
            case 'end_date':
                if (!nextValues.end_date) return 'Please choose an end date.';
                if (nextValues.start_date && nextValues.end_date <= nextValues.start_date) {
                    return 'End date must be after the start date.';
                }
                return '';
            case 'travelers_count': {
                const count = Number(nextValues.travelers_count);
                if (nextValues.travelers_count === '' || !Number.isInteger(count) || count < 1) {
                    return 'Travelers count must be a whole number of at least 1.';
                }
                return '';
            }
            case 'total_budget': {
                const budget = Number(nextValues.total_budget);
                if (nextValues.total_budget === '' || Number.isNaN(budget) || budget < 0) {
                    return 'Total budget must be 0 or greater.';
                }
                return '';
            }
            default:
                return '';
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        const nextValues = { ...values, [name]: value };
        setValues(nextValues);

        if (errors[name] || touched[name]) {
            const msg = validateField(name, nextValues);
            setErrors((prev) => {
                const next = { ...prev };
                if (!msg) delete next[name];
                else if (touched[name]) next[name] = msg;
                return next;
            });
        }
        if (name === 'start_date' && (errors.end_date || touched.end_date)) {
            const endMsg = validateField('end_date', nextValues);
            setErrors((prev) => {
                const next = { ...prev };
                if (!endMsg) delete next.end_date;
                else if (touched.end_date) next.end_date = endMsg;
                return next;
            });
        }
    };

    const handleBlur = (e) => {
        const { name } = e.target;
        setTouched((prev) => ({ ...prev, [name]: true }));
        const msg = validateField(name);
        setErrors((prev) => {
            const next = { ...prev };
            if (msg) next[name] = msg;
            else delete next[name];
            return next;
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!trip?.id) return;
        setSubmitError('');

        const fields = ['title', 'destination_id', 'start_date', 'end_date', 'travelers_count', 'total_budget'];
        const nextErrors = {};
        const nextTouched = {};
        for (const f of fields) {
            nextTouched[f] = true;
            const err = validateField(f);
            if (err) nextErrors[f] = err;
        }
        setTouched((prev) => ({ ...prev, ...nextTouched }));
        setErrors(nextErrors);

        if (Object.keys(nextErrors).length > 0) {
            const firstKey = Object.keys(nextErrors)[0];
            fieldRefs.current[firstKey]?.focus();
            setSubmitError(nextErrors[firstKey]);
            return;
        }

        setSubmitting(true);
        try {
            const response = await api.put(`/trips/${trip.id}`, {
                title: values.title.trim(),
                destination_id: Number(values.destination_id),
                start_date: values.start_date,
                end_date: values.end_date,
                travelers_count: Number(values.travelers_count),
                total_budget: Number(values.total_budget),
                status: values.status,
                notes: values.notes.trim() || null,
            });
            toast.success('Trip updated successfully!');
            onSaved?.(response.data);
            dialogRef.current?.close();
        } catch (error) {
            console.error('Error updating trip', error);
            const serverErrors = error.response?.data?.errors;
            if (serverErrors && typeof serverErrors === 'object') {
                const mapped = {};
                Object.entries(serverErrors).forEach(([k, msgs]) => {
                    if (Array.isArray(msgs) && msgs[0]) mapped[k] = msgs[0];
                });
                setErrors((prev) => ({ ...prev, ...mapped }));
            }
            const errMsg = error.response?.data?.message || 'Failed to update trip';
            setSubmitError(errMsg);
            toast.error(errMsg);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <dialog
            ref={dialogRef}
            className="app-dialog"
            aria-labelledby={titleId}
            closedby="any"
        >
            <div className="app-dialog__header">
                <h1 id={titleId} className="app-dialog__title">
                    Edit Trip Plan
                </h1>
                <button
                    type="button"
                    className="app-dialog__close"
                    aria-label="Close edit trip dialog"
                    onClick={() => dialogRef.current?.close()}
                >
                    ×
                </button>
            </div>

            <form className="app-dialog__body" onSubmit={handleSubmit} noValidate>
                {submitError && (
                    <div role="alert" className="trip-notification trip-notification--error">
                        <span aria-hidden="true">⚠</span>
                        <span>{submitError}</span>
                    </div>
                )}

                <div className="form-group">
                    <label htmlFor={fieldId('title')} className="form-label">
                        Trip Title <span className="trip-required" aria-hidden="true">*</span>
                    </label>
                    <input
                        ref={(el) => { fieldRefs.current.title = el; }}
                        id={fieldId('title')}
                        name="title"
                        type="text"
                        autoFocus
                        className={`form-control ${errors.title ? 'error' : ''}`}
                        value={values.title}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={Boolean(errors.title)}
                        aria-describedby={errors.title ? errorId('title') : undefined}
                        required
                    />
                    {errors.title && (
                        <p id={errorId('title')} className="form-error">Error: {errors.title}</p>
                    )}
                </div>

                <div className="app-dialog__grid">
                    <div className="form-group">
                        <label htmlFor={fieldId('destination_id')} className="form-label">
                            Destination <span className="trip-required" aria-hidden="true">*</span>
                        </label>
                        <select
                            ref={(el) => { fieldRefs.current.destination_id = el; }}
                            id={fieldId('destination_id')}
                            name="destination_id"
                            className={`form-control ${errors.destination_id ? 'error' : ''}`}
                            value={values.destination_id}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            aria-invalid={Boolean(errors.destination_id)}
                            aria-describedby={errors.destination_id ? errorId('destination_id') : undefined}
                            required
                        >
                            <option value="" disabled>Select a Destination...</option>
                            {destinations.map((d) => (
                                <option key={d.id} value={d.id}>{d.name}</option>
                            ))}
                        </select>
                        {errors.destination_id && (
                            <p id={errorId('destination_id')} className="form-error">Error: {errors.destination_id}</p>
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor={fieldId('status')} className="form-label">
                            Trip Status
                        </label>
                        <select
                            id={fieldId('status')}
                            name="status"
                            className="form-control"
                            value={values.status}
                            onChange={handleChange}
                        >
                            {TRIP_STATUSES.map((s) => (
                                <option key={s.value} value={s.value}>{s.label}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="app-dialog__grid">
                    <div className="form-group">
                        <label htmlFor={fieldId('start_date')} className="form-label">
                            Start Date <span className="trip-required" aria-hidden="true">*</span>
                        </label>
                        <input
                            ref={(el) => { fieldRefs.current.start_date = el; }}
                            id={fieldId('start_date')}
                            name="start_date"
                            type="date"
                            className={`form-control ${errors.start_date ? 'error' : ''}`}
                            value={values.start_date}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            aria-invalid={Boolean(errors.start_date)}
                            aria-describedby={errors.start_date ? errorId('start_date') : undefined}
                            required
                        />
                        {errors.start_date && (
                            <p id={errorId('start_date')} className="form-error">Error: {errors.start_date}</p>
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor={fieldId('end_date')} className="form-label">
                            End Date <span className="trip-required" aria-hidden="true">*</span>
                        </label>
                        <input
                            ref={(el) => { fieldRefs.current.end_date = el; }}
                            id={fieldId('end_date')}
                            name="end_date"
                            type="date"
                            min={values.start_date || undefined}
                            className={`form-control ${errors.end_date ? 'error' : ''}`}
                            value={values.end_date}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            aria-invalid={Boolean(errors.end_date)}
                            aria-describedby={errors.end_date ? errorId('end_date') : undefined}
                            required
                        />
                        {errors.end_date && (
                            <p id={errorId('end_date')} className="form-error">Error: {errors.end_date}</p>
                        )}
                    </div>
                </div>

                <div className="app-dialog__grid">
                    <div className="form-group">
                        <label htmlFor={fieldId('travelers_count')} className="form-label">
                            Travelers Count <span className="trip-required" aria-hidden="true">*</span>
                        </label>
                        <input
                            ref={(el) => { fieldRefs.current.travelers_count = el; }}
                            id={fieldId('travelers_count')}
                            name="travelers_count"
                            type="number"
                            min="1"
                            step="1"
                            className={`form-control ${errors.travelers_count ? 'error' : ''}`}
                            value={values.travelers_count}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            aria-invalid={Boolean(errors.travelers_count)}
                            aria-describedby={errors.travelers_count ? errorId('travelers_count') : undefined}
                            required
                        />
                        {errors.travelers_count && (
                            <p id={errorId('travelers_count')} className="form-error">Error: {errors.travelers_count}</p>
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor={fieldId('total_budget')} className="form-label">
                            Total Budget ($) <span className="trip-required" aria-hidden="true">*</span>
                        </label>
                        <input
                            ref={(el) => { fieldRefs.current.total_budget = el; }}
                            id={fieldId('total_budget')}
                            name="total_budget"
                            type="number"
                            min="0"
                            step="any"
                            className={`form-control ${errors.total_budget ? 'error' : ''}`}
                            value={values.total_budget}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            aria-invalid={Boolean(errors.total_budget)}
                            aria-describedby={errors.total_budget ? errorId('total_budget') : undefined}
                            required
                        />
                        {errors.total_budget && (
                            <p id={errorId('total_budget')} className="form-error">Error: {errors.total_budget}</p>
                        )}
                    </div>
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                    <label htmlFor={fieldId('notes')} className="form-label">
                        Notes / Special Requests
                    </label>
                    <textarea
                        id={fieldId('notes')}
                        name="notes"
                        rows={3}
                        className="form-control trip-textarea"
                        placeholder="Add flight preferences, dietary needs, or itinerary notes..."
                        value={values.notes}
                        onChange={handleChange}
                    />
                </div>

                <div className="app-dialog__footer">
                    <button
                        type="button"
                        className="btn btn-outline"
                        onClick={() => dialogRef.current?.close()}
                        disabled={submitting}
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={submitting}
                    >
                        {submitting ? 'Saving Changes...' : 'Save Changes'}
                    </button>
                </div>
            </form>
        </dialog>
    );
};

export default TripFormModal;
