# RoomRevive AI — Reimagine Your Space

> Complete, modern, responsive AI-powered interior visualisation and intelligent room makeover recommendation platform.

RoomRevive AI is an independent, standalone AI SaaS platform. It serves individual consumers seeking photorealistic room makeovers and intelligent recommendations for furniture, lighting, wall textures, rugs, and decor elements. RoomRevive AI provides design inspiration and advisory specifications rather than acting as a direct e-commerce shop.

---

## 🌟 Key Features

### 1. 🎨 Dedicated AI Room Makeover Studio
- **Step 1: Reference Room Upload**: Drag-and-drop or browse files (JPG, PNG, WEBP, up to 12MB) with live validation and preview.
- **Step 2: Room Type Selector**: 11 room categories (Bedroom, Living Room, Kitchen, Bathroom, Dining Room, Study, Home Office, Kids Room, Shop, Commercial Office, Other).
- **Step 3: Interior Design Styles**: 11 visual styles with architectural cues (Modern, Minimalist, Luxury, Scandinavian, Bohemian, Industrial, Indian Modern, Japandi, Contemporary, Traditional Indian, Mediterranean).
- **Step 4: Color Palettes**: Visual swatches for Neutral, White & Beige, Brown & Cream, Pastel, Earthy, Black & Gold, Sage & Olive, Coastal Navy, or Custom.
- **Step 5: Budget Conditioning**: Direct budget tiers in INR (₹) (Under ₹5,000, ₹5k–₹15k, ₹15k–₹30k, ₹30k–₹50k, Above ₹50k, and Custom Budget) to guide accessible or luxury aesthetics.
- **Step 6: Custom Preferences & Architectural Preservation**: Toggle to enforce architectural room layout & window positions, plus freeform instructions.
- **Step 7: Provider-Independent AI Engine**: Integrates with Google Gemini / Imagen 3 API with reference-conditioned image prompts. Includes a transparent, clearly labeled demo mode when API keys are not provided.
- **Step 8: Results & Split Comparison Slider**: Interactive before-and-after slider, design variation generator, high-res download, and sharing.

### 2. 🛋️ "Recommended Items for Your New Room" Section
- Automatically generated upon room makeover completion.
- Intelligently recommends:
  - Furniture suitable for the space (beds, sofas, tables, wardrobes).
  - Curtains, blinds, and window draping.
  - Wall paintings, canvas frames, and wall decor.
  - Lamps, chandeliers, and architectural 2700K ambient lighting.
  - Hand-knotted and flat-weave carpets & rugs.
  - Indoor plants (biophilic accents).
  - Space-saving storage consoles and floating ledges.
- Shows item name, reference photo, why it suits the redesigned room, suggested material & color, estimated price range in INR (₹), recommended dimensions, and budget-friendly alternatives.
- **Independent Advisory Disclaimer**: Prominently informs customers that RoomRevive AI provides design inspiration only, allowing them to independently purchase items from their preferred online or offline retailers.

### 3. 🤖 AI Design Assistant (Chatbot)
- Floating interactive interior design conversational assistant.
- Understands room types, compact spaces, budget trade-offs (e.g. ₹10,000 upgrades), lighting advice, and style pairings.
- Transparently labeled as AI recommendations with quick-action shortcuts to studio and style inspiration.

### 4. 🏢 B2B Business Portal & Dashboard
- Business registration capturing name, owner, phone, email, category, address, state, city, and speciality description.
- Product catalogue manager: Add, edit, delete real items with stock status.
- Inbound customer enquiry manager with status tracking (`New` -> `Contacted` -> `Quotation Sent` -> `Converted` -> `Closed`).
- Digital quotation dispatcher with itemized costs, shipping notes, and terms.
- Real database analytics: Actual view counts, impressions, and conversions.

### 5. 👤 Customer Dashboard
- View and revisit previously generated AI room designs.
- Room project manager.
- Saved bookmark favourites for products.
- Real-time AI credit tracking and plan tier status.
- Inquiries sent and quotations received.

### 6. 🛡️ Administrator Dashboard
- Platform-wide statistics: registered users, verified storefronts, products listed, AI generations, room projects, and customer inquiries.
- Dynamic subscription plan price editor (editable directly in database).
- AI usage and credit monitoring.

### 7. 💳 Pricing & Subscription Architecture
- **Individual Plans**: FREE (₹0), PLUS (₹199/month), PRO (₹399/month).
- **Business Plans**: STARTER (₹499/month), GROWTH (₹999/month), PREMIUM (₹1,999/month).
- Server-side payment compliance notice (prevents unconfigured gateway errors).

---

## 🗄️ Database Architecture (PostgreSQL / Supabase)

The complete SQL migration script is located in [`supabase_schema.sql`](file:///supabase_schema.sql). It features all 17 tables with foreign keys, constraints, triggers, and Row Level Security (RLS) policies:

1. `profiles`
2. `businesses`
3. `products`
4. `room_projects`
5. `generated_designs`
6. `design_preferences`
7. `enquiries`
8. `quotations`
9. `orders`
10. `subscriptions`
11. `plans`
12. `ai_generation_usage`
13. `payments`
14. `favourites`
15. `business_reviews`
16. `notifications`

---

## 🚀 Setup & Installation Instructions

### Prerequisites
- Node.js 18+ (tested with Node v24)
- npm or pnpm

### 1. Clone & Install
```bash
cd roomrevive-ai
npm install
```

### 2. Environment Variables (.env)
Create a `.env` file in the root folder:
```env
# Optional: Add your Google Gemini / Imagen API Key to switch from demo mode to live AI generation
VITE_GEMINI_API_KEY=your_gemini_api_key_here

# Optional: Supabase configuration
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```
*Note: If `VITE_GEMINI_API_KEY` is not provided, the studio automatically runs in transparent Demo Mode without breaking.*

### 3. Run Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:5173`.

### 4. Build for Production (Cloudflare Pages / Vercel / Netlify)
```bash
npm run build
```
The output directory will be `dist/`.

---

## 🎨 Brand Design Guidelines
- **Backgrounds**: Warm off-white (`#FAF8F5`)
- **Accents**: Muted Sage Green (`#4E6E58`), Soft Terracotta (`#C97A58`), Cream (`#F5EBE0`)
- **Typography**: Editorial serif headings combined with modern clean sans-serif UI elements.
