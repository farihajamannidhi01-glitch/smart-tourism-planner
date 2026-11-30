import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const EmergencySOS = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggle = () => setIsOpen(!isOpen);

    return (
        <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 9999, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '1rem' }}>
            
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.9 }}
                        transition={{ duration: 0.2 }}
                        className="card-glass p-4"
                        style={{ width: '260px', boxShadow: '0 10px 40px rgba(220, 38, 38, 0.3)', border: '1px solid rgba(220, 38, 38, 0.5)' }}
                    >
                        <h4 className="text-red-500 font-bold mb-3 flex items-center gap-2">
                            🚨 Emergency Contacts
                        </h4>
                        <div className="space-y-2 mb-3">
                            <a href="tel:999" className="btn w-full btn-sm" style={{ backgroundColor: 'var(--navy-2)', color: 'white', border: '1px solid var(--glass-border)' }}>
                                🚓 Police - 999
                            </a>
                            <a href="tel:199" className="btn w-full btn-sm" style={{ backgroundColor: 'var(--navy-2)', color: 'white', border: '1px solid var(--glass-border)' }}>
                                🚑 Ambulance - 199
                            </a>
                            <a href="tel:16162" className="btn w-full btn-sm" style={{ backgroundColor: 'var(--navy-2)', color: 'white', border: '1px solid var(--glass-border)' }}>
                                🛡️ Tourist Police - 16162
                            </a>
                        </div>
                        <p className="text-xs text-muted text-center border-t border-navy-3 pt-2">
                            Stay calm and dial the numbers in case of emergency.
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>

            <button
                onClick={toggle}
                className="shadow"
                style={{
                    width: '60px', height: '60px', borderRadius: '50%',
                    backgroundColor: isOpen ? 'var(--navy-2)' : '#ef4444', 
                    color: 'white', border: 'none', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.5rem', transition: 'all 0.3s ease'
                }}
            >
                {isOpen ? '✖' : '🆘'}
            </button>
        </div>
    );
};

export default EmergencySOS;
