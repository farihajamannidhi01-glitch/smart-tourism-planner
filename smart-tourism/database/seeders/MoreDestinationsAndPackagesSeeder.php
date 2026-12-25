<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Destination;
use App\Models\TravelPackage;
use App\Models\Hotel;
use App\Models\Transport;

class MoreDestinationsAndPackagesSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Add missing popular Bangladesh destinations
        $bandarban = Destination::firstOrCreate(
            ['name' => 'Bandarban'],
            [
                'description'        => 'Home to Nilgiri Hills, Boga Lake, Nafakhum Waterfall, and Chimbuk Hill — Bangladesh\'s premier trekking and mountain adventure destination.',
                'location'           => 'Bandarban, Chittagong Hill Tracts',
                'country'            => 'Bangladesh',
                'category'           => 'mountain',
                'image'              => 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800',
                'average_rating'     => 4.9,
                'min_price'          => 3500,
                'max_price'          => 18000,
                'is_featured'        => true,
                'highlights'         => ['Nilgiri Hills', 'Boga Lake', 'Nafakhum Waterfall', 'Golden Temple (Buddha Dhatu Jadi)'],
                'best_time_to_visit' => ['October', 'November', 'December', 'January', 'February'],
            ]
        );

        $rangamati = Destination::firstOrCreate(
            ['name' => 'Rangamati'],
            [
                'description'        => 'The Lake City of Bangladesh featuring serene Kaptai Lake, the iconic Hanging Bridge, Shuvolong Waterfall, and indigenous hill culture.',
                'location'           => 'Rangamati, Chittagong Hill Tracts',
                'country'            => 'Bangladesh',
                'category'           => 'mountain',
                'image'              => 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=800',
                'average_rating'     => 4.7,
                'min_price'          => 2800,
                'max_price'          => 12000,
                'is_featured'        => true,
                'highlights'         => ['Kaptai Lake Boat Cruise', 'Hanging Bridge', 'Shuvolong Waterfall', 'Rajban Vihara'],
                'best_time_to_visit' => ['September', 'October', 'November', 'December', 'January'],
            ]
        );

        $saintMartin = Destination::firstOrCreate(
            ['name' => "Saint Martin's Island"],
            [
                'description'        => 'Bangladesh\'s only coral island in the Bay of Bengal, famous for crystal-clear turquoise water, coconut groves, and Chera Dwip.',
                'location'           => "Teknaf, Cox's Bazar",
                'country'            => 'Bangladesh',
                'category'           => 'beach',
                'image'              => 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
                'average_rating'     => 4.85,
                'min_price'          => 4500,
                'max_price'          => 16000,
                'is_featured'        => true,
                'highlights'         => ['Chera Dwip', 'Coral Reefs', 'Stargazing on Beach', 'Fresh Coral BBQ'],
                'best_time_to_visit' => ['November', 'December', 'January', 'February'],
            ]
        );

        $kuakata = Destination::firstOrCreate(
            ['name' => 'Kuakata'],
            [
                'description'        => 'Known as Sagar Kannya (Daughter of the Sea), Kuakata offers the rare beauty of watching both sunrise and sunset from the same sandy beach.',
                'location'           => 'Patuakhali, Barishal Division',
                'country'            => 'Bangladesh',
                'category'           => 'beach',
                'image'              => 'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?w=800',
                'average_rating'     => 4.5,
                'min_price'          => 2500,
                'max_price'          => 9500,
                'is_featured'        => false,
                'highlights'         => ['Sunrise & Sunset Beach', 'Fatrar Char', 'Misripara Buddhist Temple', 'Red Crab Island'],
                'best_time_to_visit' => ['November', 'December', 'January', 'February', 'March'],
            ]
        );

        $sylhet = Destination::firstOrCreate(
            ['name' => 'Sylhet (Ratargul & Jaflong)'],
            [
                'description'        => 'Explore Bangladesh\'s only freshwater swamp forest at Ratargul, emerald waters of Lalakhal, and stone-filled hills of Jaflong & Bisnakandi.',
                'location'           => 'Sylhet Division',
                'country'            => 'Bangladesh',
                'category'           => 'wildlife',
                'image'              => 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800',
                'average_rating'     => 4.75,
                'min_price'          => 3000,
                'max_price'          => 13500,
                'is_featured'        => true,
                'highlights'         => ['Ratargul Swamp Forest', 'Jaflong Zero Point', 'Bisnakandi', 'Lalakhal Boat Ride'],
                'best_time_to_visit' => ['June', 'July', 'August', 'September', 'October'],
            ]
        );

        // Fetch existing destinations to add multi-budget packages
        $coxsBazar = Destination::where('name', "Cox's Bazar")->first();
        $sundarbans = Destination::where('name', 'Sundarbans')->first();
        $sajek = Destination::where('name', 'Sajek Valley')->first();
        $srimangal = Destination::where('name', 'Srimangal')->first();

        // 2. Travel Packages across all budget tiers
        $packages = [
            // Bandarban
            [
                'name'           => 'Bandarban Nilgiri & Boga Lake Budget Trek',
                'description'    => '2-night adventure covering Nilgiri clouds, Chimbuk Hill, and Boga Lake homestay.',
                'destination_id' => $bandarban->id,
                'price'          => 4500,
                'duration_days'  => 3,
                'max_capacity'   => 20,
                'difficulty'     => 'moderate',
                'inclusions'     => ['Chander Gari Jeep', 'Homestay Accommodation', 'All Meals', 'Local Guide'],
                'exclusions'     => ['Personal gear', 'Snacks'],
                'is_active'      => true,
            ],
            [
                'name'           => 'Bandarban Premium Hill Resort & Nafakhum Expedition',
                'description'    => '4-day guided expedition to Remakri, Nafakhum Waterfall, and luxury hill-view resort stay.',
                'destination_id' => $bandarban->id,
                'price'          => 14500,
                'duration_days'  => 4,
                'max_capacity'   => 14,
                'difficulty'     => 'hard',
                'inclusions'     => ['Hill Resort Stay', 'Boat & Jeep Transfers', 'All Meals', 'Trekking Guide'],
                'exclusions'     => ['Personal insurance'],
                'is_active'      => true,
            ],
            // Rangamati
            [
                'name'           => 'Rangamati Kaptai Lake Ultra Budget Tour',
                'description'    => '2-day scenic trip covering Hanging Bridge, Kaptai Lake boat tour, and Shuvolong Waterfall.',
                'destination_id' => $rangamati->id,
                'price'          => 2900,
                'duration_days'  => 2,
                'max_capacity'   => 25,
                'difficulty'     => 'easy',
                'inclusions'     => ['Lake Boat Cruise', 'Standard Hotel', 'Breakfast & Lunch', 'Entry Tickets'],
                'exclusions'     => ['Dinner', 'Shopping'],
                'is_active'      => true,
            ],
            [
                'name'           => 'Rangamati Lakefront Resort & Culture Tour',
                'description'    => '3-day relaxing escape at Kaptai Lake island resort with tribal food and handicraft tour.',
                'destination_id' => $rangamati->id,
                'price'          => 7500,
                'duration_days'  => 3,
                'max_capacity'   => 18,
                'difficulty'     => 'easy',
                'inclusions'     => ['Lake Resort Stay', 'Private Boat', 'All Meals', 'Cultural Guide'],
                'exclusions'     => ['Personal purchases'],
                'is_active'      => true,
            ],
            // Saint Martin's Island
            [
                'name'           => "Saint Martin's Coral Island & Chera Dwip Package",
                'description'    => '3-day island getaway with ship tickets, beach cottage, Chera Dwip boat trip, and seafood BBQ.',
                'destination_id' => $saintMartin->id,
                'price'          => 6800,
                'duration_days'  => 3,
                'max_capacity'   => 24,
                'difficulty'     => 'easy',
                'inclusions'     => ['Cruise Ship Ticket', 'Beach Cottage', 'Chera Dwip Boat', 'Seafood BBQ'],
                'exclusions'     => ['Water sports'],
                'is_active'      => true,
            ],
            // Kuakata
            [
                'name'           => 'Kuakata Sunrise & Sunset Budget Escape',
                'description'    => '2-day relaxing beach tour with Fatrar Char boat ride and Rakhaine market visit.',
                'destination_id' => $kuakata->id,
                'price'          => 3200,
                'duration_days'  => 2,
                'max_capacity'   => 25,
                'difficulty'     => 'easy',
                'inclusions'     => ['AC Bus Transfer', 'Hotel Stay', 'Breakfast', 'Fatrar Char Boat'],
                'exclusions'     => ['Lunch & Dinner'],
                'is_active'      => true,
            ],
            // Sylhet
            [
                'name'           => 'Sylhet Ratargul, Jaflong & Bisnakandi Explorer',
                'description'    => '3-day nature package across swamp forests, crystal rivers, and lush tea estates.',
                'destination_id' => $sylhet->id,
                'price'          => 5500,
                'duration_days'  => 3,
                'max_capacity'   => 20,
                'difficulty'     => 'easy',
                'inclusions'     => ['Swamp Forest Boat', 'Hotel Stay', 'Local Transport', 'Breakfast'],
                'exclusions'     => ['Dinner'],
                'is_active'      => true,
            ],
        ];

        if ($sundarbans) {
            $packages[] = [
                'name'           => 'Sundarbans Budget Mangrove Weekend Tour',
                'description'    => '2-day guided Karamjol & Harbaria mangrove boat excursion from Khulna.',
                'destination_id' => $sundarbans->id,
                'price'          => 5800,
                'duration_days'  => 2,
                'max_capacity'   => 22,
                'difficulty'     => 'easy',
                'inclusions'     => ['River Boat', 'All Meals', 'Forest Guard & Guide', 'Permits'],
                'exclusions'     => ['Khulna Transfer'],
                'is_active'      => true,
            ];
            $packages[] = [
                'name'           => 'Sundarbans Luxury Cruiser Safari',
                'description'    => '4-day private AC cabin vessel expedition to Katka, Kochikhali, and Jamtola Beach.',
                'destination_id' => $sundarbans->id,
                'price'          => 24000,
                'duration_days'  => 4,
                'max_capacity'   => 12,
                'difficulty'     => 'moderate',
                'inclusions'     => ['AC Cabin Cruiser', 'Chef Meals', 'Naturalist Guide', 'All Permits'],
                'exclusions'     => ['Personal tips'],
                'is_active'      => true,
            ];
        }

        if ($coxsBazar) {
            $packages[] = [
                'name'           => "Cox's Bazar Ultra Budget Backpacker Trip",
                'description'    => '2-day budget beach trip covering Kolatoli, Inani Beach, and Himchari.',
                'destination_id' => $coxsBazar->id,
                'price'          => 2800,
                'duration_days'  => 2,
                'max_capacity'   => 30,
                'difficulty'     => 'easy',
                'inclusions'     => ['Non-AC Bus', 'Shared Room', 'Beach Sightseeing'],
                'exclusions'     => ['Meals'],
                'is_active'      => true,
            ];
            $packages[] = [
                'name'           => "Cox's Bazar 5-Star Luxury Honeymoon & Family Retreat",
                'description'    => '4-day luxury sea-view suite stay with round-trip flight and private Marine Drive tour.',
                'destination_id' => $coxsBazar->id,
                'price'          => 22000,
                'duration_days'  => 4,
                'max_capacity'   => 10,
                'difficulty'     => 'easy',
                'inclusions'     => ['Domestic Flight', '5-Star Sea View Suite', 'Buffet Breakfast', 'Private Car'],
                'exclusions'     => ['Spa extras'],
                'is_active'      => true,
            ];
        }

        if ($sajek) {
            $packages[] = [
                'name'           => 'Sajek Valley Budget Group Escape',
                'description'    => '2-night economy cottage stay with Chander Gari transfer from Khagrachari.',
                'destination_id' => $sajek->id,
                'price'          => 4800,
                'duration_days'  => 3,
                'max_capacity'   => 24,
                'difficulty'     => 'moderate',
                'inclusions'     => ['Chander Gari', 'Shared Cottage', 'Breakfast & Dinner'],
                'exclusions'     => ['Lunch'],
                'is_active'      => true,
            ];
        }

        if ($srimangal) {
            $packages[] = [
                'name'           => 'Srimangal Tea Garden & Lawachara Budget Tour',
                'description'    => '2-day tour of tea estates, Lawachara National Park, and Nilkantha 7-Layer Tea.',
                'destination_id' => $srimangal->id,
                'price'          => 3800,
                'duration_days'  => 2,
                'max_capacity'   => 20,
                'difficulty'     => 'easy',
                'inclusions'     => ['Eco Cottage', 'Park Entry', 'Local Guide', 'Breakfast'],
                'exclusions'     => ['Train Ticket'],
                'is_active'      => true,
            ];
            $packages[] = [
                'name'           => 'Srimangal Luxury Tea Resort Wellness Stay',
                'description'    => '3-day luxury resort retreat amid tea gardens with cycling and rainforest safari.',
                'destination_id' => $srimangal->id,
                'price'          => 13500,
                'duration_days'  => 3,
                'max_capacity'   => 12,
                'difficulty'     => 'easy',
                'inclusions'     => ['5-Star Tea Resort', 'All Meals', 'Guided Safari', 'Bicycle Tour'],
                'exclusions'     => ['Spa'],
                'is_active'      => true,
            ];
        }

        foreach ($packages as $pkg) {
            TravelPackage::firstOrCreate(
                ['name' => $pkg['name'], 'destination_id' => $pkg['destination_id']],
                $pkg
            );
        }

        // 3. Hotels & Transports for new destinations
        $hotels = [
            [
                'name'            => 'Nilgiri Hill Resort',
                'destination_id'  => $bandarban->id,
                'address'         => 'Nilgiri Road, Bandarban',
                'price_per_night' => 4200,
                'rating'          => 4.7,
                'star_rating'     => '4',
                'amenities'       => ['Cloud View', 'Restaurant', 'Bonfire', 'WiFi'],
            ],
            [
                'name'            => 'Aronnok Holiday Resort',
                'destination_id'  => $rangamati->id,
                'address'         => 'Kaptai Lake View, Rangamati',
                'price_per_night' => 3000,
                'rating'          => 4.5,
                'star_rating'     => '3',
                'amenities'       => ['Lake View', 'Boat Pier', 'Restaurant', 'WiFi'],
            ],
            [
                'name'            => 'Blue Marine Resort',
                'destination_id'  => $saintMartin->id,
                'address'         => "West Beach, Saint Martin's Island",
                'price_per_night' => 3800,
                'rating'          => 4.6,
                'star_rating'     => '3',
                'amenities'       => ['Beachfront', 'Seafood BBQ', 'Generator Backup'],
            ],
        ];

        foreach ($hotels as $hotel) {
            Hotel::firstOrCreate(
                ['name' => $hotel['name'], 'destination_id' => $hotel['destination_id']],
                $hotel
            );
        }

        $transports = [
            [
                'provider_name'  => 'Saint Martin Paribahan',
                'type'           => 'bus',
                'destination_id' => $bandarban->id,
                'from_location'  => 'Dhaka (Fakirapool)',
                'price'          => 950,
                'duration_hours' => 9,
                'schedule'       => ['09:30 PM', '10:30 PM'],
            ],
            [
                'provider_name'  => 'Hanif Enterprise',
                'type'           => 'bus',
                'destination_id' => $rangamati->id,
                'from_location'  => 'Dhaka (Sayedabad)',
                'price'          => 850,
                'duration_hours' => 8,
                'schedule'       => ['09:00 PM', '10:15 PM'],
            ],
            [
                'provider_name'  => 'Keari Sindbad Cruise',
                'type'           => 'ferry',
                'destination_id' => $saintMartin->id,
                'from_location'  => 'Teknaf Jetty',
                'price'          => 1100,
                'duration_hours' => 2,
                'schedule'       => ['09:30 AM'],
            ],
        ];

        foreach ($transports as $tr) {
            Transport::firstOrCreate(
                ['provider_name' => $tr['provider_name'], 'destination_id' => $tr['destination_id']],
                $tr
            );
        }
    }
}
