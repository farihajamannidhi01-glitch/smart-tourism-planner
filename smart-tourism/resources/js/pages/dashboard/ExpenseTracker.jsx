import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { toast } from 'react-toastify';

const ExpenseTracker = () => {
    const [expenses, setExpenses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState({ category: 'food', amount: '', date: '', note: '' });
    const [submitting, setSubmitting] = useState(false);

    const categories = ['food', 'transport', 'hotel', 'shopping', 'activity', 'other'];
    const categoryIcons = {
        food: '🍔', transport: '🚕', hotel: '🏨', shopping: '🛍️', activity: '🏄', other: '📝'
    };

    const fetchExpenses = async () => {
        try {
            const res = await api.get('/expenses');
            setExpenses(Array.isArray(res.data) ? res.data : []);
        } catch (error) {
            toast.error('Failed to load expenses');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchExpenses();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await api.post('/expenses', form);
            toast.success('Expense added successfully');
            setForm({ category: 'food', amount: '', date: '', note: '' });
            fetchExpenses();
        } catch (error) {
            toast.error('Failed to add expense');
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this expense?')) return;
        try {
            await api.delete(`/expenses/${id}`);
            toast.success('Expense deleted');
            fetchExpenses();
        } catch (error) {
            toast.error('Failed to delete expense');
        }
    };

    const totalExpense = expenses.reduce((sum, item) => sum + parseFloat(item.amount), 0);

    return (
        <div className="grid grid-2 gap-8">
            {/* Form Section */}
            <div className="card-glass p-6">
                <h3 className="text-lg font-bold mb-4 text-teal">Add New Expense</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="form-group">
                        <label>Category</label>
                        <select
                            className="form-control"
                            value={form.category}
                            onChange={e => setForm({ ...form, category: e.target.value })}
                        >
                            {categories.map(c => (
                                <option key={c} value={c}>{categoryIcons[c]} {c.charAt(0).toUpperCase() + c.slice(1)}</option>
                            ))}
                        </select>
                    </div>
                    <div className="grid grid-2 gap-4">
                        <div className="form-group">
                            <label>Amount (৳)</label>
                            <input
                                type="number"
                                className="form-control"
                                value={form.amount}
                                onChange={e => setForm({ ...form, amount: e.target.value })}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Date</label>
                            <input
                                type="date"
                                className="form-control"
                                value={form.date}
                                onChange={e => setForm({ ...form, date: e.target.value })}
                                required
                            />
                        </div>
                    </div>
                    <div className="form-group">
                        <label>Note (Optional)</label>
                        <input
                            type="text"
                            className="form-control"
                            value={form.note}
                            onChange={e => setForm({ ...form, note: e.target.value })}
                            placeholder="e.g. Dinner at Cox's Bazar"
                        />
                    </div>
                    <button type="submit" className="btn btn-teal w-full" disabled={submitting}>
                        {submitting ? 'Adding...' : 'Add Expense'}
                    </button>
                </form>
            </div>

            {/* List Section */}
            <div className="card-glass p-6">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-bold text-gold">Expense History</h3>
                    <div className="text-right">
                        <span className="text-xs text-muted block">Total Spent</span>
                        <span className="font-bold text-teal text-xl">৳{totalExpense.toLocaleString()}</span>
                    </div>
                </div>

                {loading ? (
                    <div className="text-center py-4"><div className="spinner"></div></div>
                ) : expenses.length === 0 ? (
                    <p className="text-center text-muted py-8 text-sm">No expenses recorded yet.</p>
                ) : (
                    <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                        {expenses.map(expense => (
                            <div key={expense.id} className="flex justify-between items-center border border-navy-3 p-3 rounded bg-navy-2/30">
                                <div className="flex items-center gap-3">
                                    <div className="text-2xl">{categoryIcons[expense.category] || '💰'}</div>
                                    <div>
                                        <h4 className="font-semibold text-sm capitalize">{expense.category}</h4>
                                        <p className="text-xs text-muted">{expense.date} • {expense.note}</p>
                                    </div>
                                </div>
                                <div className="text-right flex items-center gap-4">
                                    <span className="font-bold text-gold">৳{parseFloat(expense.amount).toLocaleString()}</span>
                                    <button
                                        onClick={() => handleDelete(expense.id)}
                                        className="text-red-500 hover:text-red-400 text-xs"
                                        title="Delete"
                                    >
                                        ✖
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ExpenseTracker;
