import React, { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { toast } from 'react-toastify';
import api from '../../api/axios';
import { motion } from 'framer-motion';

const BookingCheckout = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { user } = useAuth();
    
    // Expect state to be passed from the referring page
    // { type: 'package' | 'hotel', item: object }
    const bookingData = location.state;
    
    const [numPersons, setNumPersons] = useState(1);
    const [paymentMethod, setPaymentMethod] = useState('card');
    const [isProcessing, setIsProcessing] = useState(false);
    
    // Demo Card details
    const [cardDetails, setCardDetails] = useState({
        name: user?.name || '',
        number: '',
        expiry: '',
        cvv: ''
    });

    if (!bookingData || !bookingData.item) {
        return (
            <div className="section-container text-center py-20">
                <h2>No Booking Information Found</h2>
                <p className="text-muted mb-4">Please select a package or hotel to book.</p>
                <Link to="/packages" className="btn btn-teal">Browse Packages</Link>
            </div>
        );
    }

    const { type, item } = bookingData;
    const basePrice = type === 'package' ? parseFloat(item.price) : parseFloat(item.price_per_night);
    const totalPrice = basePrice * numPersons;

    const handleConfirmBooking = async (e) => {
        e.preventDefault();
        
        if (paymentMethod === 'card' && (!cardDetails.number || !cardDetails.expiry || !cardDetails.cvv)) {
            toast.error('Please fill in all card details for the demo payment.');
            return;
        }

        setIsProcessing(true);

        try {
            // Determine bookable_type based on the model in Laravel backend
            // Typically App\Models\TravelPackage or App\Models\Hotel
            const bookableType = type === 'package' ? 'App\\Models\\TravelPackage' : 'App\\Models\\Hotel';

            const payload = {
                bookable_type: bookableType,
                bookable_id: item.id,
                total_price: totalPrice,
                status: 'confirmed',
                payment_status: 'paid',
                payment_method: paymentMethod
            };

            await api.post('/bookings', payload);
            
            // Simulate payment processing delay
            setTimeout(() => {
                toast.success('Payment successful! Booking confirmed.');
                navigate('/tourist/dashboard');
            }, 1500);

        } catch (error) {
            console.error('Booking failed', error);
            toast.error(error.response?.data?.message || 'Failed to process booking');
            setIsProcessing(false);
        }
    };

    return (
        <div className="page-padding">
            <div className="max-w-4xl mx-auto">
                <h1 className="mb-8 text-center text-3xl font-bold">Secure Checkout</h1>
                
                <div className="grid grid-2 gap-8">
                    {/* Left Column: Booking Details */}
                    <div>
                        <div className="card-glass p-6 mb-6">
                            <h3 className="text-lg font-bold text-teal mb-4 border-b border-navy-3 pb-3">Order Summary</h3>
                            <div className="flex gap-4 items-start mb-4">
                                {item.image && (
                                    <img 
                                        src={item.image} 
                                        alt={item.name} 
                                        className="w-24 h-24 object-cover rounded-md"
                                    />
                                )}
                                <div>
                                    <h4 className="font-bold text-lg">{item.name}</h4>
                                    <p className="text-sm text-muted capitalize">{type} Booking</p>
                                    <p className="text-teal font-bold mt-2">৳{basePrice.toLocaleString()} {type === 'package' ? '/ person' : '/ night'}</p>
                                </div>
                            </div>
                            
                            <div className="form-group mb-0">
                                <label>Number of {type === 'package' ? 'Persons' : 'Rooms/Nights'}</label>
                                <input 
                                    type="number" 
                                    min="1" 
                                    className="form-control"
                                    value={numPersons}
                                    onChange={(e) => setNumPersons(parseInt(e.target.value) || 1)}
                                />
                            </div>
                        </div>

                        <div className="card-glass p-6 bg-navy-2/50">
                            <div className="flex justify-between mb-2 text-sm text-muted">
                                <span>Base Price</span>
                                <span>৳{basePrice.toLocaleString()} x {numPersons}</span>
                            </div>
                            <div className="flex justify-between mb-4 text-sm text-muted">
                                <span>Taxes & Fees (5%)</span>
                                <span>৳{(totalPrice * 0.05).toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between items-center border-t border-navy-3 pt-4">
                                <span className="font-bold text-lg">Total Due</span>
                                <span className="font-bold text-2xl text-gold">৳{(totalPrice * 1.05).toLocaleString()}</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Payment Info */}
                    <div>
                        <form onSubmit={handleConfirmBooking} className="card-glass p-6">
                            <h3 className="text-lg font-bold text-teal mb-4 border-b border-navy-3 pb-3">Payment Method</h3>
                            
                            <div className="flex gap-4 mb-6">
                                <label className={`flex-1 p-3 border rounded cursor-pointer text-center ${paymentMethod === 'card' ? 'border-teal bg-teal/10' : 'border-navy-3'}`}>
                                    <input 
                                        type="radio" 
                                        name="payment" 
                                        value="card" 
                                        className="hidden"
                                        checked={paymentMethod === 'card'}
                                        onChange={() => setPaymentMethod('card')}
                                    />
                                    💳 Credit/Debit Card
                                </label>
                                <label className={`flex-1 p-3 border rounded cursor-pointer text-center ${paymentMethod === 'bkash' ? 'border-teal bg-teal/10' : 'border-navy-3'}`}>
                                    <input 
                                        type="radio" 
                                        name="payment" 
                                        value="bkash" 
                                        className="hidden"
                                        checked={paymentMethod === 'bkash'}
                                        onChange={() => setPaymentMethod('bkash')}
                                    />
                                    📱 bKash / Nagad
                                </label>
                            </div>

                            <AnimatePresence mode="wait">
                                {paymentMethod === 'card' && (
                                    <motion.div 
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="space-y-4 overflow-hidden"
                                    >
                                        <div className="p-3 bg-blue-900/30 border border-blue-500/30 rounded mb-4 text-sm">
                                            ℹ️ This is a demo system. You can enter any dummy card details. No real charges will be made.
                                        </div>
                                        <div className="form-group">
                                            <label>Name on Card</label>
                                            <input 
                                                type="text" 
                                                className="form-control" 
                                                value={cardDetails.name}
                                                onChange={e => setCardDetails({...cardDetails, name: e.target.value})}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Card Number</label>
                                            <input 
                                                type="text" 
                                                className="form-control" 
                                                placeholder="xxxx xxxx xxxx xxxx"
                                                maxLength="16"
                                                value={cardDetails.number}
                                                onChange={e => setCardDetails({...cardDetails, number: e.target.value})}
                                            />
                                        </div>
                                        <div className="grid grid-2 gap-4">
                                            <div className="form-group">
                                                <label>Expiry (MM/YY)</label>
                                                <input 
                                                    type="text" 
                                                    className="form-control" 
                                                    placeholder="12/25"
                                                    value={cardDetails.expiry}
                                                    onChange={e => setCardDetails({...cardDetails, expiry: e.target.value})}
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label>CVV</label>
                                                <input 
                                                    type="password" 
                                                    className="form-control" 
                                                    placeholder="123"
                                                    maxLength="4"
                                                    value={cardDetails.cvv}
                                                    onChange={e => setCardDetails({...cardDetails, cvv: e.target.value})}
                                                />
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {paymentMethod === 'bkash' && (
                                    <motion.div 
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="text-center p-6 border border-dashed border-navy-3 rounded"
                                    >
                                        <div className="text-4xl mb-3">📱</div>
                                        <p className="text-sm text-muted mb-4">You will be redirected to the secure Mobile Banking portal to complete your payment.</p>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <button 
                                type="submit" 
                                className="btn btn-gold w-full mt-6 flex items-center justify-center gap-2"
                                disabled={isProcessing}
                                style={{ height: '54px', fontSize: '1.1rem' }}
                            >
                                {isProcessing ? (
                                    <>
                                        <div className="spinner" style={{ width: '20px', height: '20px', borderWidth: '2px' }}></div>
                                        Processing Payment...
                                    </>
                                ) : (
                                    `Pay ৳${(totalPrice * 1.05).toLocaleString()}`
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookingCheckout;
