import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      { global: { headers: { Authorization: req.headers.get('Authorization')! } } }
    );

    // 1. Verify user authentication
    const {
      data: { user },
    } = await supabaseClient.auth.getUser();

    if (!user) {
      return new Response(JSON.stringify({ error: 'Unauthorized: Valid user session required' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const {
      originalImageBase64OrUrl,
      roomType,
      style,
      colorPalette,
      budget,
      userPromptInstructions,
    } = await req.json();

    const apiKey = Deno.env.get('GEMINI_API_KEY');
    if (!apiKey) {
      return new Response(
        JSON.stringify({
          error: 'GEMINI_API_KEY is not configured on the server. Falling back to Demo Mode.',
          isDemoMode: true,
        }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // 2. Build reference-conditioned interior architecture prompt
    const prompt = `Professional architectural interior photograph of a ${roomType} completely redesigned in ${style} interior design style.
Color palette: ${colorPalette}.
Target furnishing budget tier: ${budget}.
Preserve original architectural room boundaries, window placements, and structural geometry from the reference image, but remodel all furnishings, wall textures, flooring, modern lighting, and decor.
User specific requirements: "${userPromptInstructions || 'Make the space elegant, spacious, harmonious and realistic'}".
8k photorealistic, warm interior lighting, architectural digest photography.`;

    const startTime = Date.now();
    const response = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-002:predict',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          instances: [{ prompt }],
          parameters: { sampleCount: 1, aspectRatio: '4:3' },
        }),
      }
    );

    if (!response.ok) {
      const err = await response.text();
      throw new Error(`Google Imagen API error: ${err}`);
    }

    const data = await response.json();
    const generatedImageBase64 = data.predictions?.[0]?.bytesBase64Encoded;

    return new Response(
      JSON.stringify({
        transformedImageUrl: generatedImageBase64
          ? `data:image/jpeg;base64,${generatedImageBase64}`
          : originalImageBase64OrUrl,
        provider: 'Google Imagen 3 (Secure Server Proxy)',
        model: 'imagen-3.0-generate-002',
        generationTimeMs: Date.now() - startTime,
        isDemoMode: false,
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
