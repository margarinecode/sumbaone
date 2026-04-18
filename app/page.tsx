'use client'

import { useState } from 'react'
import { MapPin, Waves, Utensils, BookOpen, Zap, Globe2, Music, ChevronDown, MapPinned } from 'lucide-react'

export default function Home() {
  const [expandedDistrict, setExpandedDistrict] = useState<string | null>(null)
  const [selectedDay, setSelectedDay] = useState<number | null>(null)

  const districts = [
    { name: 'Sumbawa Barat', highlights: 'Surfing capital, Malimbu beach, pristine coastline' },
    { name: 'Sumbawa Tengah', highlights: 'Local villages, traditional markets, agricultural heart' },
    { name: 'Sumbawa Timur', highlights: 'Lava landscape, Mount Tambora, geological wonders' },
    { name: 'Bima', highlights: 'Historic port, Donggo highlands, breathtaking views' },
  ]

  const destinations = [
    { name: 'Malimbu Beach', emoji: '🏄', desc: 'Legendary surf breaks with crystal clear waters' },
    { name: 'Mount Tambora', emoji: '🌋', desc: 'Historic volcano with stunning crater views' },
    { name: 'Hu\'u Beach', emoji: '🏖️', desc: 'Untouched paradise with golden sand' },
    { name: 'Gili Islands', emoji: '🏝️', desc: 'Tiny islands perfect for snorkeling and diving' },
    { name: 'Bima Old Town', emoji: '🏛️', desc: 'Rich history and traditional architecture' },
    { name: 'Donggo Highlands', emoji: '⛰️', desc: 'Cool mountain villages with traditional culture' },
  ]

  const traditions = [
    { name: 'Gendang Beleq', desc: 'Traditional war drum performances with fierce energy', arts: true },
    { name: 'Weaving Arts', desc: 'Hand-woven textiles with intricate indigenous patterns', arts: true },
    { name: 'Tribal Ceremonies', desc: 'Ancient rituals celebrating life and heritage', arts: true },
    { name: 'Horse Racing', desc: 'Exhilarating Pasola festivals with mounted warriors', arts: true },
  ]

  const culinary = [
    { name: 'Tinutuan', desc: 'Savory rice porridge with coconut and spices' },
    { name: 'Ikan Bakar', desc: 'Grilled fish seasoned with local herbs' },
    { name: 'Gule Kambing', desc: 'Slow-cooked goat curry with aromatic spices' },
    { name: 'Bebek Betutu', desc: 'Traditional slow-roasted duck wrapped in leaves' },
    { name: 'Soto Ayam', desc: 'Golden turmeric chicken soup with local twist' },
    { name: 'Coconut Rice', desc: 'Fragrant rice cooked in fresh coconut milk' },
  ]

  const funFacts = [
    { fact: 'Mount Tambora\'s 1815 eruption was the loudest sound ever recorded in history—heard 3,200 km away!' },
    { fact: 'Sumbawa is home to the world\'s largest fish—the gentle whale shark—migrating through these waters.' },
    { fact: 'The island\'s 365 days of sunshine means year-round adventure and no winter blues!' },
    { fact: 'Sumbawan weavers create textiles so intricate they can take months to complete a single piece.' },
    { fact: 'The Pasola festival involves warrior-like horse races that have been held for centuries.' },
    { fact: 'Sumbawa\'s reefs contain over 3,000 species of fish—more than anywhere else on Earth!' },
  ]

  const itinerary = [
    {
      day: 1,
      title: 'Arrival & Beach Paradise',
      activities: [
        'Arrive at Sumbawa Barat, settle into your eco-lodge',
        'Sunset at Malimbu Beach, watch surfers catch golden hour waves',
        'Dinner with fresh grilled fish overlooking the ocean',
      ],
      hotels: 'Malimbu Beach Resort, Puri Lumbung Cottages',
    },
    {
      day: 2,
      title: 'Adventure & Culture',
      activities: [
        'Morning snorkeling at Gili Islands',
        'Afternoon visit to local weaving workshops',
        'Evening Gendang Beleq traditional drum performance',
        'Feast on Gule Kambing and local specialties',
      ],
      hotels: 'Gili Nanggu Cottage, Local Community Homestay',
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#33a9a0] to-[#c4e81d] flex items-center justify-center">
              <MapPin size={20} className="text-white" />
            </div>
            <span className="font-bold text-xl text-gray-900">Sumbawa</span>
          </div>
          <button className="px-6 py-2 bg-gradient-to-r from-[#33a9a0] to-[#c4e81d] text-gray-900 font-bold rounded-lg hover:shadow-lg transition-all">
            Explore Now
          </button>
        </div>
      </nav>

      {/* HERO SECTION - Image with Whale Shark & Tagline */}
      <section className="relative h-[600px] overflow-hidden">
        <img
          src="/sumbawa-whale-shark.jpg"
          alt="Whale shark in Sumbawa waters"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
        
        <div className="absolute inset-0 flex flex-col items-center justify-end pb-16 text-center">
          <h1 className="text-5xl sm:text-7xl font-black text-white mb-4 text-balance">
            Where Whale Sharks Roam
          </h1>
          <p className="text-lg sm:text-2xl text-white/90 max-w-2xl mb-8">
            Indonesia's best-kept secret where adventure meets ancient traditions
          </p>
          <button className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#33a9a0] to-[#c4e81d] text-gray-900 font-bold text-lg rounded-xl hover:shadow-2xl transition-all transform hover:-translate-y-1">
            Discover Sumbawa
            <Waves size={24} />
          </button>
        </div>
      </section>

      {/* MAPS SECTION - Island Map & Tourist Destinations */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl sm:text-6xl font-black text-gray-900 mb-4">Island Map & Destinations</h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl">Navigate the wonder of Sumbawa</p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Map Placeholder */}
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden border-4 border-[#33a9a0]">
              <div className="aspect-square bg-gradient-to-br from-[#33a9a0]/20 via-[#c4e81d]/10 to-blue-50 flex items-center justify-center p-8">
                <div className="text-center">
                  <MapPin size={64} className="text-[#33a9a0] mx-auto mb-4" />
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">Sumbawa Island</h3>
                  <p className="text-gray-600">Interactive map coming soon</p>
                  <div className="mt-8 space-y-3 text-left max-w-sm">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-[#33a9a0]"></div>
                      <span className="text-gray-700">Sumbawa Barat - Surf Paradise</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-[#c4e81d]"></div>
                      <span className="text-gray-700">Sumbawa Tengah - Cultural Heart</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-[#33a9a0]"></div>
                      <span className="text-gray-700">Sumbawa Timur - Volcanic Wonders</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-[#c4e81d]"></div>
                      <span className="text-gray-700">Bima - Historic Port</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Destination Highlights */}
            <div className="space-y-4">
              {destinations.map((dest) => (
                <div
                  key={dest.name}
                  className="bg-white rounded-xl p-6 border-l-4 border-[#33a9a0] shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
                >
                  <div className="flex items-start gap-4">
                    <span className="text-5xl">{dest.emoji}</span>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900">{dest.name}</h3>
                      <p className="text-gray-600">{dest.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CULINARY SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl sm:text-6xl font-black text-gray-900 mb-4">Eat Like a Local</h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl">Flavors that dance with fire and island spices</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {culinary.map((dish) => (
              <div
                key={dish.name}
                className="bg-gradient-to-br from-[#33a9a0]/5 to-[#c4e81d]/5 rounded-xl p-8 border-2 border-gray-100 hover:border-[#33a9a0] transition-all hover:shadow-lg"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-2">{dish.name}</h3>
                <p className="text-gray-600">{dish.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-gradient-to-r from-[#33a9a0] to-[#c4e81d] rounded-2xl p-10 text-gray-900">
            <h3 className="text-3xl font-bold mb-4">The Sumbawan Kitchen</h3>
            <p className="text-lg leading-relaxed">
              Cooking in Sumbawa is an art form passed down through generations. Fresh catch from the ocean, aromatic spices grown in local fields, and techniques refined over centuries create a culinary experience that's simply unforgettable.
            </p>
          </div>
        </div>
      </section>

      {/* HISTORY SECTION */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl sm:text-6xl font-black text-gray-900 mb-4">Where History Erupted</h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl">Sumbawa's story is one of power, resilience, and transformation</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-10 border-2 border-[#33a9a0]/30 shadow-lg">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Mount Tambora's Eruption</h3>
              <p className="text-gray-700 mb-4">
                In 1815, Mount Tambora erupted with such ferocity it changed the world's climate. Today, the crater remains a testament to nature's raw power.
              </p>
              <p className="text-gray-600">The volcano shaped Sumbawa's identity and continues to define its rugged, untamed character.</p>
            </div>

            <div className="bg-white rounded-2xl p-10 border-2 border-[#c4e81d]/30 shadow-lg">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Trade Routes & Sultanates</h3>
              <p className="text-gray-700 mb-4">
                For centuries, Sumbawa was ruled by powerful sultanates thriving on spice trade routes. Bima became a major port.
              </p>
              <p className="text-gray-600">This rich political heritage left impressive palaces and a culture of honor that persists today.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CULTURE & ARTS SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl sm:text-6xl font-black text-gray-900 mb-4">Culture & Arts</h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl">Arts, Traditions & Living Heritage</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {traditions.map((tradition) => (
              <div
                key={tradition.name}
                className="bg-gradient-to-br from-[#33a9a0]/10 to-[#c4e81d]/10 rounded-2xl p-10 border-2 border-[#33a9a0]/20 shadow-lg hover:shadow-xl transition-all"
              >
                <Music className="text-[#33a9a0] mb-4" size={40} />
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{tradition.name}</h3>
                <p className="text-gray-700">{tradition.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-[#33a9a0] to-[#c4e81d] rounded-3xl p-12 text-gray-900">
            <h3 className="text-4xl font-bold mb-6">The Sumbanese Spirit Lives On</h3>
            <p className="text-xl leading-relaxed">
              Sumbawa people are warriors at heart. Their traditions celebrate courage, honor, and connection to nature. From thunderous Gendang Beleq drums to mesmerizing weaving patterns, culture isn't just preserved—it's lived every single day. Young generations proudly carry ancestral wisdom into the modern era.
            </p>
          </div>
        </div>
      </section>

      {/* INNOVATION MEETS TRADITION */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl sm:text-6xl font-black text-gray-900 mb-4">Innovation Meets Tradition</h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl">The future is being built here, with respect for the past</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-10 border-2 border-[#33a9a0]/20 shadow-lg hover:shadow-xl transition-all">
              <Zap className="text-[#33a9a0] mb-4" size={40} />
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Renewable Energy Revolution</h3>
              <p className="text-gray-700">
                Sumbawa harnesses abundant sunshine and wind to power a sustainable future. Solar farms and wind turbines transform the island into a clean energy hub.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-10 border-2 border-[#c4e81d]/20 shadow-lg hover:shadow-xl transition-all">
              <Globe2 className="text-[#c4e81d] mb-4" size={40} />
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Digital Connectivity</h3>
              <p className="text-gray-700">
                Fast internet and digital infrastructure bring entrepreneurship and opportunities without erasing the island's authentic character. Tech startups are emerging.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-10 border-2 border-[#33a9a0]/20 shadow-lg hover:shadow-xl transition-all">
              <BookOpen className="text-[#33a9a0] mb-4" size={40} />
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Cultural Preservation</h3>
              <p className="text-gray-700">
                Digital archives protect traditional knowledge. Young people learn from elders through modern platforms while keeping practices alive in real communities.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-10 border-2 border-[#c4e81d]/20 shadow-lg hover:shadow-xl transition-all">
              <Utensils className="text-[#c4e81d] mb-4" size={40} />
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Sustainable Tourism</h3>
              <p className="text-gray-700">
                Eco-lodges and community-based tourism create jobs while protecting natural resources. Tourism dollars benefit locals directly, supporting education.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TRIP PLANNER - 1-2 Day Itinerary */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl sm:text-6xl font-black text-gray-900 mb-4">Your Perfect Trip Plan</h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl">Suggested 1-2 Day Itinerary: Destinations, Hotels & Activities</p>

          <div className="space-y-6">
            {itinerary.map((item) => (
              <div
                key={item.day}
                onClick={() => setSelectedDay(selectedDay === item.day ? null : item.day)}
                className="bg-gradient-to-br from-[#33a9a0]/10 to-[#c4e81d]/10 rounded-2xl overflow-hidden border-2 border-[#33a9a0]/30 cursor-pointer hover:shadow-xl transition-all"
              >
                <div className="p-8 flex items-center justify-between">
                  <div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-2">Day {item.day}</h3>
                    <p className="text-2xl text-[#33a9a0] font-bold">{item.title}</p>
                  </div>
                  <ChevronDown
                    size={32}
                    className={`text-[#33a9a0] transition-transform ${selectedDay === item.day ? 'rotate-180' : ''}`}
                  />
                </div>

                {selectedDay === item.day && (
                  <div className="border-t-2 border-[#33a9a0]/30 p-8 bg-white/50">
                    <div className="mb-6">
                      <h4 className="text-xl font-bold text-gray-900 mb-4">Activities</h4>
                      <ul className="space-y-2">
                        {item.activities.map((activity, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <span className="text-[#33a9a0] font-bold">✓</span>
                            <span className="text-gray-700">{activity}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-gray-900 mb-2">Recommended Hotels</h4>
                      <p className="text-gray-700">{item.hotels}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 bg-gradient-to-r from-[#33a9a0] to-[#c4e81d] rounded-2xl p-10 text-gray-900">
            <h3 className="text-3xl font-bold mb-4">Pro Tips for Your Trip</h3>
            <ul className="space-y-2 text-lg">
              <li>• Best time to visit: May to September for dry season and ideal surfing</li>
              <li>• Best time for whale sharks: June to August</li>
              <li>• Rent a scooter or book local guides for authentic experiences</li>
              <li>• Try street food markets for authentic, affordable local cuisine</li>
            </ul>
          </div>
        </div>
      </section>

      {/* FUN FACTS */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl sm:text-6xl font-black text-gray-900 mb-4">Did You Know?</h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl">Amazing facts about Sumbawa</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {funFacts.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-8 border-l-4 border-[#33a9a0] shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all"
              >
                <div className="text-5xl font-black bg-gradient-to-r from-[#33a9a0] to-[#c4e81d] bg-clip-text text-transparent mb-4">
                  {idx + 1}
                </div>
                <p className="text-gray-700 text-lg leading-relaxed">{item.fact}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-5xl sm:text-6xl font-black text-gray-900 mb-6">Ready for Your Sumbawa Adventure?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Pack your dreams, bring your camera, and get ready for a journey you'll never forget. Your adventure awaits!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-gradient-to-r from-[#33a9a0] to-[#c4e81d] text-gray-900 font-bold text-lg rounded-xl hover:shadow-2xl transition-all transform hover:-translate-y-1">
              Plan My Trip
            </button>
            <button className="px-8 py-4 bg-white text-gray-900 font-bold text-lg rounded-xl border-2 border-[#33a9a0] hover:bg-[#33a9a0]/5 transition-all">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div>
              <h4 className="text-xl font-bold mb-4 flex items-center gap-2">
                <MapPin size={24} className="text-[#c4e81d]" />
                Sumbawa
              </h4>
              <p className="text-gray-400">Indonesia's hidden gem in Nusa Tenggara Barat</p>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-[#33a9a0] transition">Destinations</a></li>
                <li><a href="#" className="hover:text-[#33a9a0] transition">Culture</a></li>
                <li><a href="#" className="hover:text-[#33a9a0] transition">Culinary</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-4">Travel Info</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-[#c4e81d] transition">Getting Here</a></li>
                <li><a href="#" className="hover:text-[#c4e81d] transition">When to Visit</a></li>
                <li><a href="#" className="hover:text-[#c4e81d] transition">Safety Tips</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-4">Connect</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-[#33a9a0] transition">Instagram</a></li>
                <li><a href="#" className="hover:text-[#33a9a0] transition">Facebook</a></li>
                <li><a href="#" className="hover:text-[#33a9a0] transition">Email</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
            <p>© 2024 Sumbawa Tourism. Crafted for adventure seekers and cultural explorers.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
