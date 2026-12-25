import React, { useEffect, useId, useRef, useState } from 'react';
import api from '../api/axios';
import { toast } from 'react-toastify';

const CATEGORIES = [
    { value: 'beach', label: 'Beach' },
    { value: 'mountain', label: 'Mountain & Hill' },
    { value: 'city', label: 'City' },
    { value: 'cultural', label: 'Cultural & Tea' },
    { value: 'adventure', label: 'Adventure' },
    { value: 'wildlife', label: 'Wildlife & Mangroves' },
    { value: 'historical', label: 'Historical' },
    { value: 'other', label: 'Other' },
];

const INITIAL_VALUES = {
    name: '',
    location: '',
    country: 'Bangladesh',
    category: 'beach',
    min_price: '',
    max_price: '',
    image: '',
    description: '',
    highlights: '',
    best_time_to_visit: '',
    is_featured: false,
};

const toCsv = (val) => (Array.isArray(val) ? val.join(', ') : (val || ''));
const fromCsv = (str) =>
    str
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean);

const DestinationFormModal = ({ isOpen, destination = null, onClose, onSaved }) => {
    const dialogRef = useRef(null);
    const fieldRefs = useRef({});
    const baseId = useId();
    const titleId = `${baseId}-title`;
    const statusId = `${baseId}-status`;

    const [values, setValues] = useState(INITIAL_VALUES);
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState('');

    const isEditing = Boolean(destination?.id);

    useEffect(() => {
        if (!isOpen) return;
        if (destination) {
            setValues({
                name: destination.name || '',
                location: destination.location || '',
                country: destination.country || 'Bangladesh',
                category: destination.category || 'beach',
                min_price: destination.min_price ?? '',
                max_price: destination.max_price ?? '',
                image: destination.image || '',
                description: destination.description || '',
                highlights: toCsv(destination.highlights),
                best_time_to_visit: toCsv(destination.best_time_to_visit),
                is_featured: Boolean(destination.is_featured),
            });
        } else {
            setValues(INITIAL_VALUES);
        }
        setErrors({});
        setTouched({});
        setSubmitError('');
    }, [isOpen, destination]);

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

        // Fallback for browsers without native closedby="any" support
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

    const validateField = (name, val, allValues = values) => {
        const trimmed = typeof val === 'string' ? val.trim() : val;
        switch (name) {
            case 'name':
                if (!trimmed) return 'Destination name is required.';
                if (trimmed.length > 255) return 'Destination name must be 255 characters or fewer.';
                return '';
            case 'location':
                if (!trimmed) return 'Location is required.';
                if (trimmed.length > 255) return 'Location must be 255 characters or fewer.';
                return '';
            case 'country':
                if (!trimmed) return 'Country is required.';
                if (trimmed.length > 100) return 'Country must be 100 characters or fewer.';
                return '';
            case 'category':
                if (!trimmed) return 'Please choose a category.';
                return '';
            case 'min_price':
                if (trimmed !== '' && (Number.isNaN(Number(trimmed)) || Number(trimmed) < 0)) {
                    return 'Minimum price must be 0 or greater.';
                }
                return '';
            case 'max_price':
                if (trimmed !== '' && (Number.isNaN(Number(trimmed)) || Number(trimmed) < 0)) {
                    return 'Maximum price must be 0 or greater.';
                }
                if (
                    trimmed !== '' &&
                    allValues.min_price !== '' &&
                    Number(trimmed) < Number(allValues.min_price)
                ) {
                    return 'Maximum price must be greater than or equal to minimum price.';
                }
                return '';
            case 'image':
                if (trimmed && !/^https?:\/\/.+/i.test(trimmed)) {
                    return 'Please enter a valid http:// or https:// image URL.';
                }
                return '';
            case 'description':
                if (!trimmed) return 'Description is required.';
                return '';
            default:
                return '';
        }
    };

    const validateAll = (currentValues) => {
        const nextErrors = {};
        const fields = ['name', 'location', 'country', 'category', 'min_price', 'max_price', 'image', 'description'];
        for (const field of fields) {
            const msg = validateField(field, currentValues[field], currentValues);
            if (msg) nextErrors[field] = msg;
        }
        return nextErrors;
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        const nextValue = type === 'checkbox' ? checked : value;
        const nextValues = { ...values, [name]: nextValue };
        setValues(nextValues);
        setSubmitError('');

        if (errors[name]) {
            const err = validateField(name, nextValue, nextValues);
            setErrors((prev) => {
                const updated = { ...prev };
                if (err) updated[name] = err;
                else delete updated[name];
                return updated;
            });
        }
    };

    const handleBlur = (e) => {
        const { name, value } = e.target;
        setTouched((prev) => ({ ...prev, [name]: true }));
        const err = validateField(name, value, values);
        setErrors((prev) => {
            const updated = { ...prev };
            if (err) updated[name] = err;
            else delete updated[name];
            return updated;
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const nextErrors = validateAll(values);
        setErrors(nextErrors);

        if (Object.keys(nextErrors).length > 0) {
            const firstField = Object.keys(nextErrors)[0];
            fieldRefs.current[firstField]?.focus();
            return;
        }

        const payload = {
            name: values.name.trim(),
            location: values.location.trim(),
            country: values.country.trim(),
            category: values.category,
            description: values.description.trim(),
            image: values.image.trim() || null,
            min_price: values.min_price === '' ? 0 : Number(values.min_price),
            max_price: values.max_price === '' ? 0 : Number(values.max_price),
            is_featured: Boolean(values.is_featured),
            highlights: fromCsv(values.highlights),
            best_time_to_visit: fromCsv(values.best_time_to_visit),
        };

        setSubmitting(true);
        setSubmitError('');
        try {
            const response = isEditing
                ? await api.put(`/admin/destinations/${destination.id}`, payload)
                : await api.post('/admin/destinations', payload);

            toast.success(isEditing ? 'Destination updated successfully!' : 'Destination added successfully!');
            onSaved?.(response.data);
            dialogRef.current?.close();
        } catch (error) {
            const serverErrors = error.response?.data?.errors;
            if (serverErrors && typeof serverErrors === 'object') {
                const mapped = {};
                for (const [key, msgs] of Object.entries(serverErrors)) {
                    mapped[key] = Array.isArray(msgs) ? msgs[0] : String(msgs);
                }
                setErrors(mapped);
                const firstKey = Object.keys(mapped)[0];
                fieldRefs.current[firstKey]?.focus();
            } else {
                const msg = error.response?.data?.message || 'Failed to save destination.';
                setSubmitError(msg);
                toast.error(msg);
            }
        } finally {
            setSubmitting(false);
        }
    };

    const fieldId = (name) => `${baseId}-${name}`;
    const errorId = (name) => `${baseId}-${name}-err`;

    return (
        <dialog
            ref={dialogRef}
            className="app-dialog"
            closedby="any"
            aria-labelledby={titleId}
        >
            <div className="app-dialog__header">
                <h1 id={titleId} className="app-dialog__title">
                    {isEditing ? 'Edit Destination' : 'Add New Destination'}
                </h1>
                <button
                    type="button"
                    className="app-dialog__close"
                    onClick={() => dialogRef.current?.close()}
                    aria-label="Close dialog"
                >
                    ✕
                </button>
            </div>

            <form
                className="app-dialog__body"
                onSubmit={handleSubmit}
                aria-labelledby={titleId}
                noValidate
            >
                <div id={statusId} role="status" aria-live="polite" style={{ minHeight: submitError ? 'auto' : 0 }}>
                    {submitError && (
                        <div className="form-error" style={{ marginBottom: '1rem', fontSize: '0.9rem' }}>
                            ⚠ {submitError}
                        </div>
                    )}
                </div>

                <div className="app-dialog__grid">
                    <div className="form-group">
                        <label htmlFor={fieldId('name')} className="form-label">
                            Destination Name <span aria-hidden="true">*</span>
                        </label>
                        <input
                            ref={(el) => { fieldRefs.current.name = el; }}
                            id={fieldId('name')}
                            name="name"
                            type="text"
                            className={`form-control ${errors.name ? 'error' : ''}`}
                            placeholder="e.g. Saint Martin's Island"
                            value={values.name}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            aria-invalid={Boolean(errors.name)}
                            aria-describedby={errors.name ? errorId('name') : undefined}
                            required
                            autoFocus
                        />
                        {errors.name && (
                            <p id={errorId('name')} className="form-error">⚠ {errors.name}</p>
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor={fieldId('location')} className="form-label">
                            Location <span aria-hidden="true">*</span>
                        </label>
                        <input
                            ref={(el) => { fieldRefs.current.location = el; }}
                            id={fieldId('location')}
                            name="location"
                            type="text"
                            className={`form-control ${errors.location ? 'error' : ''}`}
                            placeholder="e.g. Teknaf, Cox's Bazar"
                            value={values.location}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            aria-invalid={Boolean(errors.location)}
                            aria-describedby={errors.location ? errorId('location') : undefined}
                            required
                        />
                        {errors.location && (
                            <p id={errorId('location')} className="form-error">⚠ {errors.location}</p>
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor={fieldId('country')} className="form-label">
                            Country <span aria-hidden="true">*</span>
                        </label>
                        <input
                            ref={(el) => { fieldRefs.current.country = el; }}
                            id={fieldId('country')}
                            name="country"
                            type="text"
                            className={`form-control ${errors.country ? 'error' : ''}`}
                            autoComplete="country-name"
                            value={values.country}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            aria-invalid={Boolean(errors.country)}
                            aria-describedby={errors.country ? errorId('country') : undefined}
                            required
                        />
                        {errors.country && (
                            <p id={errorId('country')} className="form-error">⚠ {errors.country}</p>
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor={fieldId('category')} className="form-label">
                            Category <span aria-hidden="true">*</span>
                        </label>
                        <select
                            ref={(el) => { fieldRefs.current.category = el; }}
                            id={fieldId('category')}
                            name="category"
                            className={`form-control ${errors.category ? 'error' : ''}`}
                            value={values.category}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            aria-invalid={Boolean(errors.category)}
                            aria-describedby={errors.category ? errorId('category') : undefined}
                            required
                        >
                            {CATEGORIES.map((cat) => (
                                <option key={cat.value} value={cat.value}>
                                    {cat.label}
                                </option>
                            ))}
                        </select>
                        {errors.category && (
                            <p id={errorId('category')} className="form-error">⚠ {errors.category}</p>
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor={fieldId('min_price')} className="form-label">
                            Min Budget (BDT)
                        </label>
                        <input
                            ref={(el) => { fieldRefs.current.min_price = el; }}
                            id={fieldId('min_price')}
                            name="min_price"
                            type="text"
                            inputMode="decimal"
                            className={`form-control ${errors.min_price ? 'error' : ''}`}
                            placeholder="e.g. 5000"
                            value={values.min_price}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            aria-invalid={Boolean(errors.min_price)}
                            aria-describedby={errors.min_price ? errorId('min_price') : undefined}
                        />
                        {errors.min_price && (
                            <p id={errorId('min_price')} className="form-error">⚠ {errors.min_price}</p>
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor={fieldId('max_price')} className="form-label">
                            Max Budget (BDT)
                        </label>
                        <input
                            ref={(el) => { fieldRefs.current.max_price = el; }}
                            id={fieldId('max_price')}
                            name="max_price"
                            type="text"
                            inputMode="decimal"
                            className={`form-control ${errors.max_price ? 'error' : ''}`}
                            placeholder="e.g. 18000"
                            value={values.max_price}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            aria-invalid={Boolean(errors.max_price)}
                            aria-describedby={errors.max_price ? errorId('max_price') : undefined}
                        />
                        {errors.max_price && (
                            <p id={errorId('max_price')} className="form-error">⚠ {errors.max_price}</p>
                        )}
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor={fieldId('image')} className="form-label">
                        Image URL
                    </label>
                    <input
                        ref={(el) => { fieldRefs.current.image = el; }}
                        id={fieldId('image')}
                        name="image"
                        type="url"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        className={`form-control ${errors.image ? 'error' : ''}`}
                        placeholder="https://images.unsplash.com/photo-..."
                        value={values.image}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={Boolean(errors.image)}
                        aria-describedby={errors.image ? errorId('image') : `${fieldId('image')}-hint`}
                    />
                    <span id={`${fieldId('image')}-hint`} className="text-muted" style={{ fontSize: '0.8rem', display: 'block', marginTop: '0.25rem' }}>
                        Optional. Leave blank to use the default destination cover image.
                    </span>
                    {errors.image && (
                        <p id={errorId('image')} className="form-error">⚠ {errors.image}</p>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor={fieldId('description')} className="form-label">
                        Description <span aria-hidden="true">*</span>
                    </label>
                    <textarea
                        ref={(el) => { fieldRefs.current.description = el; }}
                        id={fieldId('description')}
                        name="description"
                        rows={3}
                        className={`form-control ${errors.description ? 'error' : ''}`}
                        placeholder="Describe what makes this destination special..."
                        value={values.description}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={Boolean(errors.description)}
                        aria-describedby={errors.description ? errorId('description') : undefined}
                        required
                    />
                    {errors.description && (
                        <p id={errorId('description')} className="form-error">⚠ {errors.description}</p>
                    )}
                </div>

                <div className="app-dialog__grid">
                    <div className="form-group">
                        <label htmlFor={fieldId('highlights')} className="form-label">
                            Highlights
                        </label>
                        <input
                            id={fieldId('highlights')}
                            name="highlights"
                            type="text"
                            className="form-control"
                            placeholder="Coral Reefs, Chera Dwip, Sunset"
                            value={values.highlights}
                            onChange={handleChange}
                            aria-describedby={`${fieldId('highlights')}-hint`}
                        />
                        <span id={`${fieldId('highlights')}-hint`} className="text-muted" style={{ fontSize: '0.8rem', display: 'block', marginTop: '0.25rem' }}>
                            Comma-separated list of highlights.
                        </span>
                    </div>

                    <div className="form-group">
                        <label htmlFor={fieldId('best_time_to_visit')} className="form-label">
                            Best Time to Visit
                        </label>
                        <input
                            id={fieldId('best_time_to_visit')}
                            name="best_time_to_visit"
                            type="text"
                            className="form-control"
                            placeholder="November, December, January"
                            value={values.best_time_to_visit}
                            onChange={handleChange}
                            aria-describedby={`${fieldId('best_time_to_visit')}-hint`}
                        />
                        <span id={`${fieldId('best_time_to_visit')}-hint`} className="text-muted" style={{ fontSize: '0.8rem', display: 'block', marginTop: '0.25rem' }}>
                            Comma-separated months or seasons.
                        </span>
                    </div>
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                    <label htmlFor={fieldId('is_featured')} className="checkbox-inline">
                        <input
                            id={fieldId('is_featured')}
                            name="is_featured"
                            type="checkbox"
                            checked={values.is_featured}
                            onChange={handleChange}
                        />
                        <span>Feature this destination on the Home page</span>
                    </label>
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
                        className="btn btn-teal"
                        disabled={submitting}
                    >
                        {submitting
                            ? 'Saving...'
                            : isEditing
                                ? 'Save Changes'
                                : 'Add Destination'}
                    </button>
                </div>
            </form>
        </dialog>
    );
};

export default DestinationFormModal;
