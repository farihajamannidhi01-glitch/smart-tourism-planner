<?php

namespace App\Support;

class BudgetTiers
{
    /**
     * Map budget tier keys to [minPrice, maxPrice] bounds in BDT.
     */
    public static function range(?string $key): ?array
    {
        if (!$key) {
            return null;
        }

        $tiers = [
            'ultra_budget' => [0, 3000],
            'budget'       => [3000, 6000],
            'moderate'     => [6000, 12000],
            'premium'      => [12000, 20000],
            'luxury'       => [20000, null],
        ];

        return $tiers[strtolower(trim($key))] ?? null;
    }
}
