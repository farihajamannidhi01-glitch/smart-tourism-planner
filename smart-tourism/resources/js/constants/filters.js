export const DESTINATION_CATEGORIES = [
    { label: 'Beach', value: 'beach' },
    { label: 'Mountain & Hill', value: 'mountain' },
    { label: 'Wildlife & Mangroves', value: 'wildlife' },
    { label: 'Cultural & Tea', value: 'cultural' },
    { label: 'Adventure', value: 'adventure' },
    { label: 'Historical', value: 'historical' },
    { label: 'City', value: 'city' },
    { label: 'Other', value: 'other' },
];

export const BUDGET_TIERS = [
    { value: 'ultra_budget', label: 'Under ৳3,000 (Ultra Budget)', min: 0, max: 3000 },
    { value: 'budget', label: '৳3,000 – ৳6,000 (Budget)', min: 3000, max: 6000 },
    { value: 'moderate', label: '৳6,000 – ৳12,000 (Moderate)', min: 6000, max: 12000 },
    { value: 'premium', label: '৳12,000 – ৳20,000 (Premium)', min: 12000, max: 20000 },
    { value: 'luxury', label: '৳20,000+ (Luxury)', min: 20000, max: Infinity },
];

export const matchesBudgetTier = (tierKey, minPrice, maxPrice) => {
    if (!tierKey) return true;
    const tier = BUDGET_TIERS.find((t) => t.value === tierKey);
    if (!tier) return true;
    const lo = Number(minPrice || 0);
    const hi = Number(maxPrice ?? minPrice ?? 0);
    return lo <= tier.max && hi >= tier.min;
};
