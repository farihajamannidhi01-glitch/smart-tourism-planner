<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User;
use App\Models\Destination;
use App\Models\TravelPackage;
use App\Models\Hotel;
use App\Models\Transport;
use App\Models\TourGroup;
use App\Models\LocalShop;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // ── Users ────────────────────────────────────────────────────
        $admin = User::firstOrCreate(
            ['email' => 'admin@smarttourism.com'],
            [
                'name'     => 'Admin User',
                'password' => Hash::make('password'),
                'role'     => 'admin',
                'phone'    => '+880-1700-000001',
                'country'  => 'Bangladesh',
            ]
        );

        $tourist1 = User::firstOrCreate(
            ['email' => 'rahim@example.com'],
            [
                'name'     => 'Rahim Uddin',
                'password' => Hash::make('password'),
                'role'     => 'tourist',
                'phone'    => '+880-1711-111111',
                'country'  => 'Bangladesh',
            ]
        );

        $tourist2 = User::firstOrCreate(
            ['email' => 'nusrat@example.com'],
            [
                'name'     => 'Nusrat Jahan',
                'password' => Hash::make('password'),
                'role'     => 'tourist',
                'phone'    => '+880-1722-222222',
                'country'  => 'Bangladesh',
            ]
        );

        if (Destination::count() > 0) {
            $this->call(MoreDestinationsAndPackagesSeeder::class);
            return;
        }

        // ── Destinations ─────────────────────────────────────────────
        $coxsBazar = Destination::create([
            'name'               => "Cox's Bazar",
            'description'        => "Home to the world's longest natural sea beach stretching 120 km. A paradise for beach lovers with golden sands, rolling waves, and spectacular sunsets.",
            'location'           => "Cox's Bazar, Chittagong Division",
            'country'            => 'Bangladesh',
            'category'           => 'beach',
            'image'              => 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
            'average_rating'     => 4.8,
            'min_price'          => 5000,
            'max_price'          => 30000,
            'is_featured'        => true,
            'highlights'         => ["World's longest beach", "Inani Beach", "Himchari Waterfall", "Ramu Buddhist Temple"],
            'best_time_to_visit' => ["October", "November", "December", "January", "February"],
        ]);

        $sundarbans = Destination::create([
            'name'               => 'Sundarbans',
            'description'        => "The largest mangrove forest in the world and UNESCO World Heritage Site. Home to the Royal Bengal Tiger, spotted deer, and diverse wildlife.",
            'location'           => 'Khulna Division',
            'country'            => 'Bangladesh',
            'category'           => 'wildlife',
            'image'              => 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800',
            'average_rating'     => 4.7,
            'min_price'          => 8000,
            'max_price'          => 25000,
            'is_featured'        => true,
            'highlights'         => ['Royal Bengal Tiger', 'Mangrove Forest', 'Boat Safari', 'Kuakata Sunset'],
            'best_time_to_visit' => ["September", "October", "November", "December"],
        ]);

        $sajek = Destination::create([
            'name'               => 'Sajek Valley',
            'description'        => "Known as the Queen of Hills, Sajek Valley offers breathtaking views of clouds rolling over the mountains. A serene escape in the Chittagong Hill Tracts.",
            'location'           => 'Rangamati, Chittagong Hill Tracts',
            'country'            => 'Bangladesh',
            'category'           => 'mountain',
            'image'              => 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800',
            'average_rating'     => 4.9,
            'min_price'          => 4000,
            'max_price'          => 15000,
            'is_featured'        => true,
            'highlights'         => ['Cloud Sea View', 'Konglak Hill', 'Tribal Culture', 'Sunrise & Sunset'],
            'best_time_to_visit' => ["November", "December", "January", "February", "March"],
        ]);

        $srimangal = Destination::create([
            'name'               => 'Srimangal',
            'description'        => "The Tea Capital of Bangladesh. Lush green tea gardens, rainforests, and the famous seven-layer tea make Srimangal a must-visit destination.",
            'location'           => 'Moulvibazar, Sylhet Division',
            'country'            => 'Bangladesh',
            'category'           => 'cultural',
            'image'              => 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
            'average_rating'     => 4.6,
            'min_price'          => 3000,
            'max_price'          => 12000,
            'is_featured'        => false,
            'highlights'         => ['Tea Gardens', 'Lawachara Forest', 'Seven Layer Tea', 'Nilkantha Tea Cabin'],
            'best_time_to_visit' => ["October", "November", "December", "January"],
        ]);

        // ── Travel Packages ───────────────────────────────────────────
        TravelPackage::create([
            'name'           => "Cox's Bazar Weekend Getaway",
            'description'    => '3-day beach holiday with hotel, transport and guided tours.',
            'destination_id' => $coxsBazar->id,
            'price'          => 8500,
            'duration_days'  => 3,
            'max_capacity'   => 30,
            'difficulty'     => 'easy',
            'inclusions'     => ['Hotel Stay (2 nights)', 'Transport from Dhaka', 'Beach guide', 'Breakfast'],
            'exclusions'     => ['Lunch & Dinner', 'Personal shopping', 'Optional activities'],
            'is_active'      => true,
        ]);

        TravelPackage::create([
            'name'           => 'Sundarbans Tiger Adventure',
            'description'    => '5-day deep jungle boat safari with wildlife experts.',
            'destination_id' => $sundarbans->id,
            'price'          => 18000,
            'duration_days'  => 5,
            'max_capacity'   => 15,
            'difficulty'     => 'moderate',
            'inclusions'     => ['Boat accommodation', 'All meals', 'Forest guide', 'Entry permits'],
            'exclusions'     => ['Personal insurance', 'Souvenirs'],
            'is_active'      => true,
        ]);

        TravelPackage::create([
            'name'           => 'Sajek Queen of Hills Tour',
            'description'    => '4-day mountain retreat in the clouds with tribal culture experience.',
            'destination_id' => $sajek->id,
            'price'          => 9500,
            'duration_days'  => 4,
            'max_capacity'   => 20,
            'difficulty'     => 'moderate',
            'inclusions'     => ['Cottage stay', 'Transport', 'Local guide', 'Breakfast & Dinner'],
            'exclusions'     => ['Lunch', 'Souvenir purchases'],
            'is_active'      => true,
        ]);

        // ── Hotels ────────────────────────────────────────────────────
        Hotel::create([
            'name'            => "Long Beach Hotel Cox's Bazar",
            'destination_id'  => $coxsBazar->id,
            'address'         => 'Kolatoli Beach Road, Cox\'s Bazar',
            'price_per_night' => 3500,
            'rating'          => 4.5,
            'star_rating'     => '4',
            'amenities'       => ['Sea View', 'Swimming Pool', 'Restaurant', 'WiFi', 'Parking', 'AC'],
            'phone'           => '+880-341-123456',
            'email'           => 'info@longbeachhotel.com',
        ]);

        Hotel::create([
            'name'            => 'Ocean Paradise Hotel',
            'destination_id'  => $coxsBazar->id,
            'address'         => 'Sugandha Beach, Cox\'s Bazar',
            'price_per_night' => 5500,
            'rating'          => 4.7,
            'star_rating'     => '5',
            'amenities'       => ['Private Beach', 'Spa', 'Pool', 'Restaurant', 'Bar', 'WiFi', 'Gym'],
            'phone'           => '+880-341-654321',
            'email'           => 'stay@oceanparadise.com',
        ]);

        Hotel::create([
            'name'            => 'Sajek Cottage Resort',
            'destination_id'  => $sajek->id,
            'address'         => 'Konglak Para, Sajek Valley',
            'price_per_night' => 2500,
            'rating'          => 4.8,
            'star_rating'     => '3',
            'amenities'       => ['Mountain View', 'Restaurant', 'Bonfire', 'Hiking Guide', 'WiFi'],
            'phone'           => '+880-351-789012',
        ]);

        // ── Transports ────────────────────────────────────────────────
        Transport::create([
            'provider_name'  => 'Green Line Bus',
            'type'           => 'bus',
            'destination_id' => $coxsBazar->id,
            'from_location'  => 'Dhaka (Arambagh)',
            'price'          => 1200,
            'duration_hours' => 10,
            'schedule'       => ['10:00 PM', '11:00 PM'],
            'contact'        => '+880-2-9558899',
        ]);

        Transport::create([
            'provider_name'  => 'US-Bangla Airlines',
            'type'           => 'flight',
            'destination_id' => $coxsBazar->id,
            'from_location'  => 'Dhaka (Hazrat Shahjalal Airport)',
            'price'          => 6500,
            'duration_hours' => 1,
            'schedule'       => ['06:00 AM', '10:00 AM', '03:00 PM'],
            'contact'        => '+880-1777-700100',
        ]);

        Transport::create([
            'provider_name'  => 'Shyamoli Paribahan',
            'type'           => 'bus',
            'destination_id' => $sajek->id,
            'from_location'  => 'Dhaka (Kalyanpur)',
            'price'          => 900,
            'duration_hours' => 8,
            'schedule'       => ['09:00 PM', '10:30 PM'],
            'contact'        => '+880-1716-654321',
        ]);

        // ── Tour Groups ───────────────────────────────────────────────
        $group1 = TourGroup::create([
            'name'             => "Cox's Bazar Christmas Group 2025",
            'description'      => 'Fun holiday trip to the sea beach. All welcome!',
            'destination_id'   => $coxsBazar->id,
            'organizer_id'     => $tourist1->id,
            'departure_date'   => '2025-12-24',
            'return_date'      => '2025-12-27',
            'max_members'      => 15,
            'current_members'  => 2,
            'price_per_person' => 7500,
            'status'           => 'open',
            'meeting_point'    => 'Dhaka Sayedabad Bus Terminal, Gate 3',
        ]);
        $group1->members()->attach($tourist1->id, ['status' => 'approved']);
        $group1->members()->attach($tourist2->id, ['status' => 'approved']);

        // ── Local Shops ───────────────────────────────────────────────
        LocalShop::create([
            'name'           => 'Mermaid Café',
            'type'           => 'restaurant',
            'destination_id' => $coxsBazar->id,
            'address'        => 'Inani Beach Road, Cox\'s Bazar',
            'map_link'       => 'https://maps.google.com/?q=Mermaid+Cafe+Cox+Bazar',
            'phone'          => '+880-341-111222',
            'description'    => 'Famous beachside café with fresh seafood and stunning ocean views.',
            'average_spend'  => 600,
            'opening_hours'  => ['Mon-Sun' => '8:00 AM - 11:00 PM'],
        ]);

        LocalShop::create([
            'name'           => 'Kolatoli Seafood Market',
            'type'           => 'market',
            'destination_id' => $coxsBazar->id,
            'address'        => 'Kolatoli Road, Cox\'s Bazar',
            'phone'          => '+880-341-333444',
            'description'    => 'Fresh fish, lobsters, and dried fish at best prices.',
            'average_spend'  => 300,
            'opening_hours'  => ['Mon-Sun' => '6:00 AM - 8:00 PM'],
        ]);

        LocalShop::create([
            'name'           => 'Nilkantha Tea Cabin',
            'type'           => 'cafe',
            'destination_id' => $srimangal->id,
            'address'        => 'Srimangal Town, Moulvibazar',
            'map_link'       => 'https://maps.google.com/?q=Nilkantha+Tea+Cabin+Srimangal',
            'phone'          => '+880-861-555666',
            'description'    => 'Home of the famous 7-layer tea. A must-visit in Srimangal.',
            'average_spend'  => 150,
            'opening_hours'  => ['Mon-Sat' => '7:00 AM - 9:00 PM', 'Sun' => '8:00 AM - 7:00 PM'],
        ]);

        LocalShop::create([
            'name'           => 'Sajek Tribal Handicraft Store',
            'type'           => 'souvenir',
            'destination_id' => $sajek->id,
            'address'        => 'Ruilui Para, Sajek Valley',
            'phone'          => '+880-351-777888',
            'description'    => 'Authentic tribal weavings, bamboo crafts, and handmade jewelry.',
            'average_spend'  => 500,
            'opening_hours'  => ['Mon-Sun' => '9:00 AM - 6:00 PM'],
        ]);

        $this->call(MoreDestinationsAndPackagesSeeder::class);
    }
}
