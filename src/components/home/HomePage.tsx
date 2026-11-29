import React from 'react';
import { useApp } from '../../context/AppContext';
import { BeforeAfterSlider } from '../studio/BeforeAfterSlider';
import {
  Sparkles,
  ArrowRight,
  Upload,
  Palette,
  Eye,
  ShieldCheck,
  Building2,
  HelpCircle,
  Star,
  ChevronRight,
  CheckCircle2
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const { setActiveView, products, setSelectedProductIdForModal } = useApp();

  const stylesList = [
    { name: 'Modern', img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=400&q=80' },
    { name: 'Minimalist', img: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=400&q=80' },
    { name: 'Luxury', img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=400&q=80' },
    { name: 'Scandinavian', img: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=400&q=80' },
    { name: 'Bohemian', img: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=400&q=80' },
    { name: 'Industrial', img: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=400&q=80' },
    { name: 'Indian Modern', img: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=400&q=80' },
    { name: 'Japandi', img: 'https://images.unsplash.com/photo-1598928636135-d146006ff4be?auto=format&fit=crop&w=400&q=80' },
    { name: 'Contemporary', img: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=400&q=80' },
    { name: 'Traditional', img: 'https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=400&q=80' }
  ];

  return (
    <div className="space-y-24 pb-20">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-16 lg:pt-20 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Headlines & CTA */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#4E6E58]/10 text-[#4E6E58] text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                AI-Powered Interior Visualisation
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-stone-900 tracking-tight leading-[1.15]">
                Your Dream Room Starts With One Photo.
              </h1>

              <p className="text-stone-600 text-base sm:text-lg max-w-xl leading-relaxed">
                Upload your room, explore beautiful interior styles, and let AI reimagine your
                space while connecting you directly with verified local furniture makers and decor
                artisans.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start pt-2">
                <button
                  onClick={() => {
                    setActiveView('makeover');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#4E6E58] hover:bg-[#3D5745] text-white px-8 py-4 rounded-full text-base font-semibold shadow-lg hover:shadow-xl transition"
                >
                  <Sparkles className="w-5 h-5 text-amber-300" />
                  <span>Transform My Room</span>
                </button>

                <button
                  onClick={() => {
                    setActiveView('explore');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white hover:bg-stone-50 border border-stone-200 text-stone-800 px-6 py-4 rounded-full text-base font-medium shadow-xs transition"
                >
                  <span>Explore Designs</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Trust Badges */}
              <div className="pt-6 flex flex-wrap items-center gap-6 justify-center lg:justify-start text-xs text-stone-500">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#4E6E58]" />
                  <span>Preserves Room Geometry</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#4E6E58]" />
                  <span>Verified Indian Catalogues</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#4E6E58]" />
                  <span>Direct Seller Enquiries</span>
                </div>
              </div>
            </div>

            {/* Right Column: Hero Interactive Before/After Transformation Slider */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-xl">
                <div className="text-xs text-stone-500 mb-2 flex items-center justify-between px-1">
                  <span className="font-medium text-stone-800">Live AI Room Transformation</span>
                  <span>Drag slider to inspect makeover</span>
                </div>

                <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl ring-1 ring-stone-900/10">
                  <BeforeAfterSlider
                    beforeImage="https://images.unsplash.com/photo-1540518614846-7ede433c4ef0?auto=format&fit=crop&w=1200&q=80"
                    afterImage="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80"
                    beforeLabel="Existing Bedroom"
                    afterLabel="RoomRevive AI (Modern)"
                    className="h-full w-full"
                  />
                </div>

                {/* Floating style pill */}
                <div className="absolute -bottom-4 left-6 bg-white border border-stone-200 rounded-2xl p-3 shadow-lg flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#EBF1ED] flex items-center justify-center text-[#4E6E58]">
                    <Palette className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-stone-400 uppercase font-semibold block">
                      Applied Aesthetic
                    </span>
                    <span className="text-xs font-bold text-stone-800">
                      Modern Minimalist • Warm Lighting
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HOW IT WORKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-semibold text-[#4E6E58] uppercase tracking-wider">
            Effortless 3-Step Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900">
            How RoomRevive AI Works
          </h2>
          <p className="text-stone-600 text-sm sm:text-base">
            No 3D modeling skills or interior design expertise required. Transform your room in
            seconds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              step: '01',
              title: 'Upload Your Room',
              desc: 'Upload a photograph of your existing bedroom, living room, kitchen, office, or other space.',
              icon: Upload
            },
            {
              step: '02',
              title: 'Choose Your Style',
              desc: 'Select your preferred interior design style, colour palette, and target furnishing budget.',
              icon: Palette
            },
            {
              step: '03',
              title: 'See the Transformation',
              desc: 'Generate an AI-powered room makeover and explore products matching your redesigned space.',
              icon: Sparkles
            }
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className="bg-white rounded-3xl p-8 border border-stone-200 shadow-xs relative space-y-4 hover:shadow-md transition"
              >
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-[#EBF1ED] text-[#4E6E58] flex items-center justify-center shadow-xs">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-2xl font-serif font-bold text-stone-300">{item.step}</span>
                </div>
                <h3 className="font-serif font-bold text-xl text-stone-900">{item.title}</h3>
                <p className="text-sm text-stone-600 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. POPULAR INTERIOR STYLES CAROUSEL / GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-semibold text-[#4E6E58] uppercase tracking-wider">
              Aesthetic Schools
            </span>
            <h2 className="text-3xl font-serif font-bold text-stone-900 mt-1">
              Popular Interior Styles
            </h2>
          </div>
          <button
            onClick={() => {
              setActiveView('makeover');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-xs font-semibold text-[#4E6E58] flex items-center gap-1 hover:underline"
          >
            <span>Try these styles in studio</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {stylesList.map((style, idx) => (
            <div
              key={idx}
              onClick={() => {
                setActiveView('makeover');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group cursor-pointer rounded-2xl overflow-hidden bg-white border border-stone-200 shadow-xs hover:shadow-md transition"
            >
              <div className="h-36 overflow-hidden">
                <img
                  src={style.img}
                  alt={style.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="p-3 text-center">
                <span className="text-xs font-serif font-bold text-stone-800">{style.name}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. AI-POWERED PRODUCT & INTERIOR RECOMMENDATIONS PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#4E6E58]/10 text-[#4E6E58] text-xs font-semibold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              Smart Styling Guidance
            </div>
            <h2 className="text-3xl font-serif font-bold text-stone-900">
              AI Recommendations For Every Room
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 mt-1 max-w-xl">
              Get intelligent styling advice, optimal dimensions, color pairings, and estimated costs for furniture, lighting, rugs, and decor.
            </p>
          </div>
          <button
            onClick={() => {
              setActiveView('makeover');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-xs font-semibold text-[#4E6E58] flex items-center gap-1 hover:underline shrink-0"
          >
            <span>Try AI Room Makeover</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: 'Low-Profile Platform Beds & Wardrobes',
              category: 'Furniture & Sleeping',
              img: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80',
              desc: 'Tailored to room square-footage with concealed storage options and natural oak or walnut tones.',
              cost: '₹14,000 – ₹28,000'
            },
            {
              title: 'Architectural Layered Ambient Lighting',
              category: 'Lamps & Luminaires',
              img: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
              desc: 'Brushed brass floor lamps and paper pendants casting 2700K warm diffused light.',
              cost: '₹3,500 – ₹9,500'
            },
            {
              title: 'Artisanal Jute & Hand-Knotted Wool Rugs',
              category: 'Textiles & Floor Accents',
              img: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80',
              desc: 'Natural undyed fiber rugs anchoring seating arrangements and dampening room acoustics.',
              cost: '₹5,500 – ₹14,000'
            }
          ].map((item, idx) => (
            <div
              key={idx}
              onClick={() => {
                setActiveView('makeover');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-xs hover:shadow-md transition cursor-pointer flex flex-col justify-between"
            >
              <div className="relative aspect-video">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3 bg-stone-900/80 text-white text-[10px] px-2.5 py-0.5 rounded-full font-semibold">
                  {item.category}
                </div>
              </div>
              <div className="p-5 space-y-2">
                <h4 className="font-serif font-bold text-stone-900 text-base">{item.title}</h4>
                <p className="text-xs text-stone-500 line-clamp-2 leading-relaxed">{item.desc}</p>
                <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-stone-400 uppercase font-semibold block">
                      Estimated Cost
                    </span>
                    <span className="font-serif font-bold text-stone-900 text-sm">
                      {item.cost}
                    </span>
                  </div>
                  <span className="text-xs text-[#4E6E58] font-semibold">Get Suggestions &rarr;</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. FOR BUSINESSES & PARTNERS BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-stone-900 text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden">
          <div className="max-w-2xl space-y-4">
            <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">
              B2B Merchant Network
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold">
              Are You a Home Decor Manufacturer or Interior Designer?
            </h2>
            <p className="text-stone-300 text-sm leading-relaxed">
              Showcase your actual furniture collections directly inside AI-transformed room
              concepts. Receive qualified customer enquiries and dispatch quotations with zero
              middlemen.
            </p>
            <div className="pt-2">
              <button
                onClick={() => {
                  setActiveView('business');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-[#4E6E58] hover:bg-[#3D5745] text-white px-6 py-3 rounded-full text-xs font-semibold shadow-md transition"
              >
                Register Your Business Profile
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SAMPLE TESTIMONIALS (Clearly marked as sample content) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-semibold text-[#4E6E58] uppercase tracking-wider">
            Early Customer Feedback
          </span>
          <h2 className="text-3xl font-serif font-bold text-stone-900">What People Are Saying</h2>
          <p className="text-xs text-stone-400 italic">
            *Sample reviews collected during initial closed beta testing program.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: 'Pooja Kashyap',
              city: 'Mumbai',
              comment:
                'I uploaded my tiny cluttered studio apartment and chose Japandi. It gave me exact layout inspiration and helped me find the right cane furniture in Pune.',
              stars: 5
            },
            {
              name: 'Dr. Siddharth Rao',
              city: 'Bengaluru',
              comment:
                'Preserving room boundaries made all the difference. Most AI tools hallucinate walls, but RoomRevive maintained my windows and electrical sockets.',
              stars: 5
            },
            {
              name: 'Nitin Oberoi',
              city: 'Delhi NCR',
              comment:
                'Being able to directly enquire with genuine bedsheet and lighting sellers saved us weeks of showroom visits.',
              stars: 5
            }
          ].map((rev, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs space-y-3">
              <div className="flex text-amber-400">
                {[...Array(rev.stars)].map((_, s) => (
                  <Star key={s} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <p className="text-xs text-stone-700 italic leading-relaxed">"{rev.comment}"</p>
              <div className="pt-2 border-t border-stone-100">
                <span className="font-bold text-stone-900 text-xs block">{rev.name}</span>
                <span className="text-[10px] text-stone-400">{rev.city}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. FREQUENTLY ASKED QUESTIONS */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 space-y-2">
          <span className="text-xs font-semibold text-[#4E6E58] uppercase tracking-wider">
            Common Questions
          </span>
          <h2 className="text-3xl font-serif font-bold text-stone-900">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-4">
          {[
            {
              q: 'How does RoomRevive AI preserve my existing room structure?',
              a: 'Our image pipeline uses reference-conditioned AI modeling that detects structural walls, flooring planes, and window positions before applying new textures, lighting, and furniture palettes.'
            },
            {
              q: 'Are the products shown in the marketplace genuine?',
              a: 'Yes. Unlike typical AI concept art, all items in our Shop section are uploaded by verified Indian furnishing businesses, manufacturers, and interior studios with real contact details.'
            },
            {
              q: 'Can I use RoomRevive AI for free?',
              a: 'Yes! Every new account receives 5 free AI makeover credits to test out room transformations across any room type.'
            },
            {
              q: 'How can home furnishing sellers join the platform?',
              a: 'Businesses can navigate to the "For Businesses" tab, register their store profile, and list products for customer inquiries.'
            }
          ].map((faq, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs space-y-2">
              <h4 className="font-serif font-bold text-stone-900 text-base">{faq.q}</h4>
              <p className="text-xs text-stone-600 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
