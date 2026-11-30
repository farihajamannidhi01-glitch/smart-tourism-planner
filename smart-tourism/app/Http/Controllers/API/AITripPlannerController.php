<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class AITripPlannerController extends Controller
{
    public function generate(Request $request)
    {
        $validated = $request->validate([
            'destination' => 'required|string',
            'days' => 'required|integer|min:1|max:14',
            'budget' => 'required|string',
            'interests' => 'nullable|array'
        ]);

        $destination = $validated['destination'];
        $days = $validated['days'];
        
        // Mocked AI Response
        // In a real application, you would call OpenAI API or Gemini API here.
        
        $itinerary = [];
        for ($i = 1; $i <= $days; $i++) {
            $itinerary[] = [
                'day' => $i,
                'title' => "Exploring the heart of {$destination}",
                'activities' => [
                    [
                        'time' => '09:00 AM',
                        'title' => 'Morning Sightseeing',
                        'description' => "Start your day with a guided tour of the famous landmarks in {$destination}.",
                    ],
                    [
                        'time' => '01:00 PM',
                        'title' => 'Local Lunch Experience',
                        'description' => 'Enjoy authentic local cuisine at a highly-rated restaurant.',
                    ],
                    [
                        'time' => '03:30 PM',
                        'title' => 'Cultural Immersion',
                        'description' => 'Visit a museum or local market to experience the true vibe of the city.',
                    ],
                    [
                        'time' => '07:00 PM',
                        'title' => 'Evening Relaxation',
                        'description' => 'Unwind at a scenic spot, watch the sunset, and grab a light dinner.',
                    ]
                ]
            ];
        }

        $response = [
            'destination' => $destination,
            'summary' => "A customized {$days}-day {$validated['budget']} trip to {$destination}.",
            'itinerary' => $itinerary
        ];

        // Simulate API delay
        sleep(2);

        return response()->json($response);
    }
}
