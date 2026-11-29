import React, { useState, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { aiStudioService } from '../../services/aiStudio';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import {
  RoomType,
  InteriorStyle,
  ColorPalette,
  BudgetRange,
  GeneratedDesign
} from '../../types';
import {
  Upload,
  Sparkles,
  RefreshCw,
  Download,
  Heart,
  Share2,
  AlertCircle,
  CheckCircle2,
  Info,
  ArrowRight,
  Sliders,
  DollarSign,
  Palette,
  Home
} from 'lucide-react';

const ROOM_TYPES: RoomType[] = [
  'Bedroom',
  'Living Room',
  'Kitchen',
  'Bathroom',
  'Dining Room',
  'Study Room',
  'Home Office',
  'Kids Room',
  'Shop',
  'Commercial Office',
  'Other'
];

const INTERIOR_STYLES: { id: InteriorStyle; label: string; desc: string; sampleImg: string }[] = [
  {
    id: 'Modern',
    label: 'Modern',
    desc: 'Clean architectural lines, neutral base, sleek accents',
    sampleImg: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'Minimalist',
    label: 'Minimalist',
    desc: 'Uncluttered functionality, warm simplicity, hidden storage',
    sampleImg: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'Luxury',
    label: 'Luxury',
    desc: 'Rich velvet textures, gold & brass accents, premium chandeliers',
    sampleImg: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'Scandinavian',
    label: 'Scandinavian',
    desc: 'Light woods, airy ambiance, cozy hygge fabrics',
    sampleImg: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'Bohemian',
    label: 'Bohemian',
    desc: 'Earthy textures, woven rattan, macramé, layered rugs',
    sampleImg: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'Industrial',
    label: 'Industrial',
    desc: 'Exposed brick, iron fixtures, distressed woods',
    sampleImg: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'Indian Modern',
    label: 'Indian Modern',
    desc: 'Heritage craft elements fused with contemporary aesthetics',
    sampleImg: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'Japandi',
    label: 'Japandi',
    desc: 'Japanese wabi-sabi meets Scandinavian warmth',
    sampleImg: 'https://images.unsplash.com/photo-1598928636135-d146006ff4be?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'Contemporary',
    label: 'Contemporary',
    desc: 'Curved organic silhouettes and bold statement focal pieces',
    sampleImg: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'Traditional Indian',
    label: 'Traditional Indian',
    desc: 'Brass artifacts, carved teak, rich silks, jaali accents',
    sampleImg: 'https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'Mediterranean',
    label: 'Mediterranean',
    desc: 'Sun-drenched whites, terracotta tiles, cobalt blue notes',
    sampleImg: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400&q=80'
  }
];

const COLOR_PALETTES: { id: ColorPalette; label: string; colors: string[] }[] = [
  { id: 'Neutral', label: 'Neutral', colors: ['#E7E5E4', '#D6D3D1', '#A8A29E'] },
  { id: 'White and Beige', label: 'White & Beige', colors: ['#FFFFFF', '#F5EBE0', '#D5BDAF'] },
  { id: 'Brown and Cream', label: 'Brown & Cream', colors: ['#4A3B32', '#9C6644', '#E6CCB2'] },
  { id: 'Pastel', label: 'Pastel Soft', colors: ['#FDE2E4', '#E2ECE9', '#DFE7FD'] },
  { id: 'Earthy', label: 'Earthy Terracotta', colors: ['#C97A58', '#8B5D33', '#DDB892'] },
  { id: 'Black and Gold', label: 'Black & Gold', colors: ['#1C1917', '#B45309', '#FBBF24'] },
  { id: 'Green and Natural', label: 'Sage & Olive', colors: ['#4E6E58', '#87A987', '#EBF1ED'] },
  { id: 'Blue and White', label: 'Coastal Navy', colors: ['#1E3A8A', '#60A5FA', '#EFF6FF'] },
  { id: 'Custom', label: 'Custom Palette', colors: ['#6366F1', '#EC4899', '#F59E0B'] }
];

const BUDGET_OPTIONS: BudgetRange[] = [
  'Under ₹5,000',
  '₹5,000–₹15,000',
  '₹15,000–₹30,000',
  '₹30,000–₹50,000',
  'Above ₹50,000',
  'Custom Budget'
];

export const RoomStudio: React.FC = () => {
  const {
    currentUser,
    deductCredit,
    addGeneratedDesign,
    addProject,
    setActiveView,
    showNotification
  } = useApp();

  // Step state
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('https://images.unsplash.com/photo-1540518614846-7ede433c4ef0?auto=format&fit=crop&w=1200&q=80');
  const [roomType, setRoomType] = useState<RoomType>('Bedroom');
  const [selectedStyle, setSelectedStyle] = useState<InteriorStyle>('Modern');
  const [selectedPalette, setSelectedPalette] = useState<ColorPalette>('White and Beige');
  const [selectedBudget, setSelectedBudget] = useState<BudgetRange>('₹15,000–₹30,000');
  const [customBudget, setCustomBudget] = useState<string>('25000');
  const [userInstructions, setUserInstructions] = useState<string>('Make my bedroom feel spacious, serene, with warm recessed lighting and cozy natural textures.');
  const [preserveLayout, setPreserveLayout] = useState<boolean>(true);

  // Generation state
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generationError, setGenerationError] = useState<string | null>(null);
  const [generatedResult, setGeneratedResult] = useState<GeneratedDesign | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!['image/jpeg', 'image/png', 'image/webp', 'image/jpg'].includes(file.type)) {
      setGenerationError('Please upload a valid image file (JPG, PNG, or WEBP).');
      return;
    }

    if (file.size > 12 * 1024 * 1024) {
      setGenerationError('Maximum upload size is 12MB. Please choose a smaller image.');
      return;
    }

    setImageFile(file);
    setGenerationError(null);

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setImagePreview(event.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleGenerate = async () => {
    if (!imagePreview) {
      setGenerationError('Please upload or select an existing room photo first.');
      return;
    }

    // Check credits
    if (!deductCredit()) {
      return;
    }

    setIsGenerating(true);
    setGenerationError(null);

    try {
      const budgetValue =
        selectedBudget === 'Custom Budget' ? `₹${customBudget}` : selectedBudget;

      const result = await aiStudioService.runMakeover({
        originalImageBase64OrUrl: imagePreview,
        roomType,
        style: selectedStyle,
        colorPalette: selectedPalette,
        budget: budgetValue,
        customBudgetInr: selectedBudget === 'Custom Budget' ? Number(customBudget) : undefined,
        userPromptInstructions: userInstructions,
        userId: currentUser.id
      });

      const projectId = `proj-${Date.now()}`;
      addProject({
        id: projectId,
        userId: currentUser.id,
        title: `${selectedStyle} ${roomType} Redesign`,
        roomType,
        originalImageUrl: imagePreview,
        notes: userInstructions,
        createdAt: new Date().toISOString()
      });

      const designObj: GeneratedDesign = {
        id: `design-${Date.now()}`,
        projectId,
        userId: currentUser.id,
        originalImageUrl: imagePreview,
        transformedImageUrl: result.transformedImageUrl,
        styleApplied: selectedStyle,
        colorPaletteApplied: selectedPalette,
        budgetConsidered: budgetValue,
        userPromptInstructions: userInstructions,
        aiProvider: result.provider,
        aiModel: result.model,
        generationTimeMs: result.generationTimeMs,
        isFavourite: false,
        createdAt: new Date().toISOString(),
        disclaimer:
          'AI-generated visual concepts are for interior styling guidance and may not represent exact dimensions or structural load limits.'
      };

      addGeneratedDesign(designObj);
      setGeneratedResult(designObj);
      setCurrentStep(8); // Move to Results
      showNotification('Your room makeover has been generated successfully!');
    } catch (err: any) {
      setGenerationError(
        err.message || 'Makeover generation failed. Please check your network or try again.'
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadImage = (url: string) => {
    const a = document.createElement('a');
    a.href = url;
    a.download = `RoomRevive-${selectedStyle}-${roomType}.jpg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showNotification('Download started.');
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header Title & Badges */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#4E6E58]/10 text-[#4E6E58] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            AI Room Makeover Studio
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 tracking-tight">
            Transform Your Room With Artificial Intelligence
          </h1>
          <p className="mt-3 text-stone-600 text-sm sm:text-base leading-relaxed">
            Upload a photo of your existing room, select your desired interior aesthetic, and our
            reference-conditioned AI will reimagine the space while preserving room layout.
          </p>

          {/* Engine Status indicator */}
          <div className="mt-4 inline-flex items-center gap-2 text-xs bg-white border border-stone-200 px-3 py-1.5 rounded-full shadow-xs">
            <span
              className={`w-2 h-2 rounded-full ${
                aiStudioService.isUsingRealAPI() ? 'bg-green-500' : 'bg-amber-500 animate-pulse'
              }`}
            />
            <span className="text-stone-700">
              Active Provider: <strong>{aiStudioService.getProviderName()}</strong>
            </span>
            {!aiStudioService.isUsingRealAPI() && (
              <span className="text-amber-700 bg-amber-50 px-2 py-0.5 rounded text-[11px] font-medium">
                Demo Matrix Active
              </span>
            )}
          </div>
        </div>

        {/* Studio Stepper Bar */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-stone-200 mb-8 overflow-x-auto">
          <div className="flex items-center justify-between min-w-[620px] text-xs font-medium">
            {[
              { num: 1, label: 'Upload Room' },
              { num: 2, label: 'Room Type' },
              { num: 3, label: 'Style' },
              { num: 4, label: 'Palette' },
              { num: 5, label: 'Budget' },
              { num: 6, label: 'Preferences' },
              { num: 7, label: 'Generate' },
              { num: 8, label: 'Results' }
            ].map((step) => {
              const isDone = currentStep > step.num;
              const isCurrent = currentStep === step.num;
              return (
                <button
                  key={step.num}
                  onClick={() => {
                    if (step.num <= 7 || generatedResult) setCurrentStep(step.num);
                  }}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl transition ${
                    isCurrent
                      ? 'bg-[#4E6E58] text-white shadow-xs font-semibold'
                      : isDone
                      ? 'text-[#4E6E58] hover:bg-[#4E6E58]/10'
                      : 'text-stone-400 hover:text-stone-600'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] ${
                      isCurrent
                        ? 'bg-white text-[#4E6E58]'
                        : isDone
                        ? 'bg-[#4E6E58]/20 text-[#4E6E58]'
                        : 'bg-stone-100 text-stone-500'
                    }`}
                  >
                    {step.num}
                  </span>
                  <span>{step.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step Content Container */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-stone-200">
          {/* STEP 1: Upload Photo */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-serif font-bold text-stone-900">
                    Step 1: Upload Your Room Photograph
                  </h3>
                  <p className="text-stone-500 text-sm mt-1">
                    Take a wide, well-lit photo of your room showing walls, floors, and furniture.
                  </p>
                </div>
                <span className="text-xs text-stone-400">JPG, PNG, WEBP (Max 12MB)</span>
              </div>

              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-stone-300 hover:border-[#4E6E58] rounded-2xl p-8 text-center cursor-pointer transition bg-stone-50/50 hover:bg-[#FAF8F5]"
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                />
                <div className="w-14 h-14 bg-white shadow-sm rounded-2xl flex items-center justify-center mx-auto mb-3 text-[#4E6E58] border border-stone-200">
                  <Upload className="w-6 h-6" />
                </div>
                <p className="text-sm font-semibold text-stone-800">
                  Drag and drop your room photo, or{' '}
                  <span className="text-[#4E6E58] underline">browse files</span>
                </p>
                <p className="text-xs text-stone-500 mt-1">
                  Supports bedrooms, living areas, dining spaces, kitchens, and offices.
                </p>
              </div>

              {/* Current Preview */}
              {imagePreview && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-stone-500">
                    <span className="font-semibold text-stone-700">Active Room Reference:</span>
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="text-[#4E6E58] font-medium hover:underline"
                    >
                      Change Photo
                    </button>
                  </div>
                  <div className="relative aspect-video max-h-80 w-full rounded-2xl overflow-hidden shadow-sm border border-stone-200">
                    <img
                      src={imagePreview}
                      alt="Room preview"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-3 left-3 bg-stone-900/70 backdrop-blur-xs text-white text-xs px-3 py-1 rounded-full">
                      Ready for transformation
                    </div>
                  </div>
                </div>
              )}

              <div className="flex justify-end pt-4">
                <button
                  onClick={() => setCurrentStep(2)}
                  className="flex items-center gap-2 bg-[#4E6E58] text-white px-6 py-2.5 rounded-full font-medium hover:bg-[#3D5745] transition shadow-sm"
                >
                  <span>Continue to Room Type</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Room Type */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-serif font-bold text-stone-900">
                  Step 2: What Type of Room is This?
                </h3>
                <p className="text-stone-500 text-sm mt-1">
                  Categorising your room helps the AI tailor functional furnishings and ergonomic
                  lighting.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {ROOM_TYPES.map((type) => (
                  <button
                    key={type}
                    onClick={() => setRoomType(type)}
                    className={`p-4 rounded-2xl border text-left transition flex items-center justify-between ${
                      roomType === type
                        ? 'border-[#4E6E58] bg-[#EBF1ED]/60 text-stone-900 ring-2 ring-[#4E6E58]'
                        : 'border-stone-200 hover:border-stone-300 text-stone-700 bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Home className="w-4 h-4 text-[#4E6E58]" />
                      <span className="text-sm font-medium">{type}</span>
                    </div>
                    {roomType === type && (
                      <CheckCircle2 className="w-4 h-4 text-[#4E6E58] shrink-0" />
                    )}
                  </button>
                ))}
              </div>

              <div className="flex justify-between pt-6 border-t border-stone-100">
                <button
                  onClick={() => setCurrentStep(1)}
                  className="px-5 py-2.5 rounded-full border border-stone-200 text-sm text-stone-700 hover:bg-stone-50"
                >
                  Back
                </button>
                <button
                  onClick={() => setCurrentStep(3)}
                  className="flex items-center gap-2 bg-[#4E6E58] text-white px-6 py-2.5 rounded-full font-medium hover:bg-[#3D5745] transition shadow-sm"
                >
                  <span>Select Interior Style</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Style Selection */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-serif font-bold text-stone-900">
                  Step 3: Choose Your Interior Design Style
                </h3>
                <p className="text-stone-500 text-sm mt-1">
                  Our model renders authentic furniture, lighting, and textures characteristic to
                  each design school.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {INTERIOR_STYLES.map((style) => (
                  <div
                    key={style.id}
                    onClick={() => setSelectedStyle(style.id)}
                    className={`group cursor-pointer rounded-2xl overflow-hidden border-2 transition-all ${
                      selectedStyle === style.id
                        ? 'border-[#4E6E58] ring-2 ring-[#4E6E58] shadow-md'
                        : 'border-stone-200 hover:border-stone-300 shadow-xs'
                    }`}
                  >
                    <div className="h-36 overflow-hidden relative">
                      <img
                        src={style.sampleImg}
                        alt={style.label}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                      {selectedStyle === style.id && (
                        <div className="absolute top-2 right-2 bg-[#4E6E58] text-white p-1 rounded-full shadow-sm">
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                      )}
                    </div>
                    <div className="p-3.5 bg-white">
                      <h4 className="font-serif font-semibold text-stone-900 text-base">
                        {style.label}
                      </h4>
                      <p className="text-xs text-stone-500 mt-0.5 line-clamp-2">{style.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-between pt-6 border-t border-stone-100">
                <button
                  onClick={() => setCurrentStep(2)}
                  className="px-5 py-2.5 rounded-full border border-stone-200 text-sm text-stone-700 hover:bg-stone-50"
                >
                  Back
                </button>
                <button
                  onClick={() => setCurrentStep(4)}
                  className="flex items-center gap-2 bg-[#4E6E58] text-white px-6 py-2.5 rounded-full font-medium hover:bg-[#3D5745] transition shadow-sm"
                >
                  <span>Choose Colour Palette</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Colour Palette */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-serif font-bold text-stone-900">
                  Step 4: Select Your Preferred Colour Palette
                </h3>
                <p className="text-stone-500 text-sm mt-1">
                  The AI will harmonise wall finishes, upholstery, curtains, and lighting warmth to
                  this palette.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {COLOR_PALETTES.map((palette) => (
                  <button
                    key={palette.id}
                    onClick={() => setSelectedPalette(palette.id)}
                    className={`p-4 rounded-2xl border text-left transition flex flex-col justify-between ${
                      selectedPalette === palette.id
                        ? 'border-[#4E6E58] bg-[#EBF1ED]/50 ring-2 ring-[#4E6E58]'
                        : 'border-stone-200 hover:border-stone-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full mb-3">
                      <span className="font-semibold text-sm text-stone-800">{palette.label}</span>
                      {selectedPalette === palette.id && (
                        <CheckCircle2 className="w-4 h-4 text-[#4E6E58]" />
                      )}
                    </div>
                    {/* Color Swatch Circles */}
                    <div className="flex items-center gap-2">
                      {palette.colors.map((color, idx) => (
                        <span
                          key={idx}
                          style={{ backgroundColor: color }}
                          className="w-7 h-7 rounded-full shadow-xs border border-stone-200"
                        />
                      ))}
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex justify-between pt-6 border-t border-stone-100">
                <button
                  onClick={() => setCurrentStep(3)}
                  className="px-5 py-2.5 rounded-full border border-stone-200 text-sm text-stone-700 hover:bg-stone-50"
                >
                  Back
                </button>
                <button
                  onClick={() => setCurrentStep(5)}
                  className="flex items-center gap-2 bg-[#4E6E58] text-white px-6 py-2.5 rounded-full font-medium hover:bg-[#3D5745] transition shadow-sm"
                >
                  <span>Set Budget Tier</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 5: Set Budget */}
          {currentStep === 5 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-serif font-bold text-stone-900">
                  Step 5: Set Your Furnishing & Decor Budget
                </h3>
                <p className="text-stone-500 text-sm mt-1">
                  Budget guides the styling algorithm towards accessible local materials or luxury
                  designer statements.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {BUDGET_OPTIONS.map((budget) => (
                  <button
                    key={budget}
                    onClick={() => setSelectedBudget(budget)}
                    className={`p-4 rounded-2xl border text-left transition flex items-center justify-between ${
                      selectedBudget === budget
                        ? 'border-[#4E6E58] bg-[#EBF1ED]/60 text-stone-900 ring-2 ring-[#4E6E58]'
                        : 'border-stone-200 hover:border-stone-300 text-stone-700 bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-[#4E6E58]" />
                      <span className="text-sm font-semibold">{budget}</span>
                    </div>
                    {selectedBudget === budget && (
                      <CheckCircle2 className="w-4 h-4 text-[#4E6E58] shrink-0" />
                    )}
                  </button>
                ))}
              </div>

              {selectedBudget === 'Custom Budget' && (
                <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 max-w-sm">
                  <label className="block text-xs font-semibold text-stone-700 uppercase mb-1">
                    Enter Target Budget in INR (₹)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-stone-400">₹</span>
                    <input
                      type="number"
                      value={customBudget}
                      onChange={(e) => setCustomBudget(e.target.value)}
                      placeholder="e.g. 75000"
                      className="w-full pl-8 pr-4 py-2 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#4E6E58]"
                    />
                  </div>
                </div>
              )}

              <div className="flex justify-between pt-6 border-t border-stone-100">
                <button
                  onClick={() => setCurrentStep(4)}
                  className="px-5 py-2.5 rounded-full border border-stone-200 text-sm text-stone-700 hover:bg-stone-50"
                >
                  Back
                </button>
                <button
                  onClick={() => setCurrentStep(6)}
                  className="flex items-center gap-2 bg-[#4E6E58] text-white px-6 py-2.5 rounded-full font-medium hover:bg-[#3D5745] transition shadow-sm"
                >
                  <span>Preferences & Instructions</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 6: Additional Preferences */}
          {currentStep === 6 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-serif font-bold text-stone-900">
                  Step 6: Fine-Tune Your Room Requirements
                </h3>
                <p className="text-stone-500 text-sm mt-1">
                  Provide custom instructions for lighting, spatial feeling, or specific focal
                  pieces.
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 uppercase mb-2">
                  Custom Instructions (e.g., "warm lighting", "spacious feel", "affordable accents")
                </label>
                <textarea
                  rows={4}
                  value={userInstructions}
                  onChange={(e) => setUserInstructions(e.target.value)}
                  placeholder="Describe details you want to see, such as: 'Keep the bed on the left wall, add sheer ivory curtains, install a soft jute rug, and add warm ceiling spotlights.'"
                  className="w-full p-4 rounded-2xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#4E6E58] text-sm text-stone-800"
                />
              </div>

              {/* Architectural Preservation Checkbox */}
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-stone-50 border border-stone-200">
                <input
                  type="checkbox"
                  id="preserveLayout"
                  checked={preserveLayout}
                  onChange={(e) => setPreserveLayout(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-stone-300 text-[#4E6E58] focus:ring-[#4E6E58]"
                />
                <label htmlFor="preserveLayout" className="text-sm text-stone-700">
                  <span className="font-semibold block text-stone-900">
                    Preserve architectural room layout & window positions
                  </span>
                  Condition the AI to maintain doors, windows, ceiling beams, and room geometry
                  while redesigning finishes and furnishings.
                </label>
              </div>

              <div className="flex justify-between pt-6 border-t border-stone-100">
                <button
                  onClick={() => setCurrentStep(5)}
                  className="px-5 py-2.5 rounded-full border border-stone-200 text-sm text-stone-700 hover:bg-stone-50"
                >
                  Back
                </button>
                <button
                  onClick={() => setCurrentStep(7)}
                  className="flex items-center gap-2 bg-[#4E6E58] text-white px-6 py-2.5 rounded-full font-medium hover:bg-[#3D5745] transition shadow-sm"
                >
                  <span>Review & Generate</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 7: Review & Generate */}
          {currentStep === 7 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-serif font-bold text-stone-900">
                  Step 7: Confirm & Generate Your AI Makeover
                </h3>
                <p className="text-stone-500 text-sm mt-1">
                  Review your specifications before dispatching the AI reference-conditioning task.
                </p>
              </div>

              {generationError && (
                <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <span>{generationError}</span>
                </div>
              )}

              {/* Summary Review Card */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 rounded-2xl bg-stone-50 border border-stone-200">
                <div className="md:col-span-1">
                  <span className="text-xs font-semibold uppercase text-stone-400 block mb-2">
                    Reference Photo
                  </span>
                  <img
                    src={imagePreview}
                    alt="Upload reference"
                    className="w-full h-44 object-cover rounded-xl shadow-xs"
                  />
                </div>
                <div className="md:col-span-2 space-y-3">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-xs text-stone-500 uppercase block">Room Type</span>
                      <span className="font-semibold text-stone-800">{roomType}</span>
                    </div>
                    <div>
                      <span className="text-xs text-stone-500 uppercase block">Selected Style</span>
                      <span className="font-semibold text-stone-800">{selectedStyle}</span>
                    </div>
                    <div>
                      <span className="text-xs text-stone-500 uppercase block">Colour Palette</span>
                      <span className="font-semibold text-stone-800">{selectedPalette}</span>
                    </div>
                    <div>
                      <span className="text-xs text-stone-500 uppercase block">Budget Tier</span>
                      <span className="font-semibold text-stone-800">
                        {selectedBudget === 'Custom Budget' ? `₹${customBudget}` : selectedBudget}
                      </span>
                    </div>
                  </div>
                  <div>
                    <span className="text-xs text-stone-500 uppercase block">Instructions</span>
                    <p className="text-xs text-stone-700 bg-white p-2.5 rounded-lg border border-stone-200 mt-1">
                      {userInstructions || 'Default harmonious makeover'}
                    </p>
                  </div>
                  <div className="text-xs text-stone-500 flex items-center gap-1.5 pt-1">
                    <Info className="w-3.5 h-3.5 text-[#4E6E58]" />
                    <span>Cost: 1 Credit (You have {currentUser.aiCreditsRemaining} remaining)</span>
                  </div>
                </div>
              </div>

              {/* Generate Button with Loading Animation */}
              <div className="text-center pt-4">
                <button
                  disabled={isGenerating}
                  onClick={handleGenerate}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gradient-to-r from-[#4E6E58] to-[#36513E] hover:from-[#3D5745] hover:to-[#2B4031] text-white px-10 py-4 rounded-full text-lg font-serif font-semibold shadow-lg hover:shadow-xl transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      <span>Generating Your Dream Room... (Please wait)</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 text-amber-300" />
                      <span>Generate My Dream Room</span>
                    </>
                  )}
                </button>
                <p className="text-xs text-stone-400 mt-3">
                  Preserves reference architecture • Generates photorealistic textures • Takes ~3
                  seconds
                </p>
              </div>
            </div>
          )}

          {/* STEP 8: Results & Interactive Comparison */}
          {currentStep === 8 && generatedResult && (
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-stone-200">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs text-[#4E6E58] bg-[#EBF1ED] px-2.5 py-0.5 rounded-full font-semibold mb-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Transformation Complete ({generatedResult.aiProvider})
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-stone-900">
                    {generatedResult.styleApplied} {roomType} Transformation
                  </h3>
                  <p className="text-xs text-stone-500 mt-0.5">
                    Budget Tier: {generatedResult.budgetConsidered} • Palette:{' '}
                    {generatedResult.colorPaletteApplied}
                  </p>
                </div>

                {/* Result Action Buttons */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => downloadImage(generatedResult.transformedImageUrl)}
                    className="flex items-center gap-1.5 bg-white border border-stone-200 hover:bg-stone-50 text-stone-700 px-3.5 py-2 rounded-xl text-xs font-semibold shadow-xs"
                  >
                    <Download className="w-4 h-4 text-stone-500" />
                    <span>Download</span>
                  </button>
                  <button
                    onClick={() => {
                      navigator.clipboard?.writeText(window.location.href);
                      showNotification('Shareable design link copied to clipboard!');
                    }}
                    className="flex items-center gap-1.5 bg-white border border-stone-200 hover:bg-stone-50 text-stone-700 px-3.5 py-2 rounded-xl text-xs font-semibold shadow-xs"
                  >
                    <Share2 className="w-4 h-4 text-stone-500" />
                    <span>Share</span>
                  </button>
                  <button
                    onClick={() => setCurrentStep(7)}
                    className="flex items-center gap-1.5 bg-[#4E6E58] hover:bg-[#3D5745] text-white px-4 py-2 rounded-xl text-xs font-semibold shadow-xs"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span>Generate Variation</span>
                  </button>
                </div>
              </div>

              {/* Before-and-After Slider Component */}
              <div className="max-w-4xl mx-auto">
                <div className="text-xs text-stone-500 mb-2 flex items-center justify-between">
                  <span>Interactive Split View (Drag slider left/right to compare):</span>
                  <span className="font-medium text-stone-700">Original vs AI Transformation</span>
                </div>
                <div className="aspect-[16/10] w-full">
                  <BeforeAfterSlider
                    beforeImage={generatedResult.originalImageUrl}
                    afterImage={generatedResult.transformedImageUrl}
                    className="h-full w-full"
                  />
                </div>
              </div>

              {/* Mandatory AI Visual Concept Disclaimer */}
              <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
                <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <strong>Visual Concept Disclaimer:</strong> {generatedResult.disclaimer} Real
                  furnishing products matching this aesthetic can be discovered in our verified
                  merchant catalogue below.
                </div>
              </div>

              {/* Explore Matching Products CTA Banner */}
              <div className="p-6 rounded-2xl bg-gradient-to-r from-stone-900 to-stone-800 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="font-serif font-semibold text-lg">
                    Shop Products Matching Your {generatedResult.styleApplied} Makeover
                  </h4>
                  <p className="text-xs text-stone-300 mt-1">
                    Connect directly with verified local decor manufacturers and furniture ateliers
                    in India.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setActiveView('shop');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-white text-stone-900 hover:bg-[#FAF8F5] px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition shrink-0"
                >
                  Explore Products
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
