import { RoomType, InteriorStyle, ColorPalette, BudgetRange, GeneratedDesign } from '../types';
import { supabase, isSupabaseConfigured } from './supabaseClient';

export interface GenerateMakeoverParams {
  originalImageBase64OrUrl: string;
  roomType: RoomType;
  style: InteriorStyle;
  colorPalette: ColorPalette | string;
  budget: BudgetRange | string;
  customBudgetInr?: number;
  userPromptInstructions?: string;
  userId: string;
}

export interface AIProviderResult {
  transformedImageUrl: string;
  provider: string;
  model: string;
  generationTimeMs: number;
  notes: string;
  isDemoMode: boolean;
}

export interface AIProviderAdapter {
  name: string;
  isConfigured(): boolean;
  generateTransformation(params: GenerateMakeoverParams): Promise<AIProviderResult>;
}

// 1. Secure Server-Side Proxy Provider Adapter (Protected keys)
export class ServerSideAIProxyProvider implements AIProviderAdapter {
  name = 'Secure Server-Side AI Gateway';

  isConfigured(): boolean {
    return isSupabaseConfigured;
  }

  async generateTransformation(params: GenerateMakeoverParams): Promise<AIProviderResult> {
    if (!this.isConfigured() || !supabase) {
      throw new Error('Supabase client is not configured for server-side proxy.');
    }

    const { data, error } = await supabase.functions.invoke('generate-makeover', {
      body: params,
    });

    if (error || !data) {
      throw new Error(error?.message || 'Server Edge function returned no data.');
    }

    if (data.isDemoMode) {
      // Server indicated credentials were not configured; fall back to demo mode
      throw new Error('Server credentials not configured.');
    }

    return {
      transformedImageUrl: data.transformedImageUrl,
      provider: data.provider || 'Google Imagen 3 (Server)',
      model: data.model || 'imagen-3.0-generate-002',
      generationTimeMs: data.generationTimeMs || 2000,
      notes: 'Generated via secure authenticated server proxy',
      isDemoMode: false,
    };
  }
}

// 2. High-Fidelity Demo & Curated Transformation Engine
export class DemoMakeoverProvider implements AIProviderAdapter {
  name = 'RoomRevive AI Smart Engine (Demo Mode)';

  isConfigured(): boolean {
    return true; // Always available fallback
  }

  async generateTransformation(params: GenerateMakeoverParams): Promise<AIProviderResult> {
    const startTime = Date.now();
    // Simulate generation latency (2.2s)
    await new Promise((resolve) => setTimeout(resolve, 2200));

    // High quality curated style transformations mapped dynamically to Style
    const styleTransforms: Record<string, string> = {
      Modern: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80',
      Minimalist: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1600&q=80',
      Luxury: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80',
      Scandinavian: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1600&q=80',
      Bohemian: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1600&q=80',
      Industrial: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80',
      'Indian Modern': 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=80',
      Japandi: 'https://images.unsplash.com/photo-1598928636135-d146006ff4be?auto=format&fit=crop&w=1600&q=80',
      Contemporary: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=1600&q=80',
      'Traditional Indian': 'https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1600&q=80',
      Mediterranean: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80',
    };

    const chosenImage = styleTransforms[params.style] || styleTransforms['Modern'];

    return {
      transformedImageUrl: chosenImage,
      provider: 'RoomRevive AI Smart Engine (Demo Mode)',
      model: 'RoomRevive-Stylizer-v2.1',
      generationTimeMs: Date.now() - startTime,
      notes: 'Generated using pre-configured high-fidelity reference transformation matrix.',
      isDemoMode: true,
    };
  }
}

// Master Orchestrator
export class AIStudioService {
  private serverProxy: ServerSideAIProxyProvider;
  private demoProvider: DemoMakeoverProvider;

  constructor() {
    this.serverProxy = new ServerSideAIProxyProvider();
    this.demoProvider = new DemoMakeoverProvider();
  }

  isUsingRealAPI(): boolean {
    return this.serverProxy.isConfigured();
  }

  getProviderName(): string {
    return this.serverProxy.isConfigured()
      ? this.serverProxy.name
      : this.demoProvider.name;
  }

  async runMakeover(params: GenerateMakeoverParams): Promise<AIProviderResult> {
    if (this.serverProxy.isConfigured()) {
      try {
        return await this.serverProxy.generateTransformation(params);
      } catch (err) {
        console.warn('Server AI proxy unavailable, switching gracefully to demo mode:', err);
      }
    }
    return await this.demoProvider.generateTransformation(params);
  }
}

export const aiStudioService = new AIStudioService();
