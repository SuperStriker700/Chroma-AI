import express from 'express';
import type { Request, Response } from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import {
  generateDetailedSpaceReply,
  identifyStarFromOpticalMetrics,
} from './server/spaceEngine.ts';
import type { OpticalMetrics } from './server/spaceEngine.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// Generous body limit for high-resolution camera/photo uploads from phones & laptops
app.use(express.json({ limit: '30mb' }));

function hasValidGeminiKey(): boolean {
  const key = process.env.GEMINI_API_KEY?.trim();
  return Boolean(key && key !== 'MY_GEMINI_API_KEY');
}

// Initialize Google GenAI client server-side only when a valid API key is present
const ai = hasValidGeminiKey()
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

// Tracks whether remote Gemini endpoint is reachable & authorized (avoids multi-second hangs)
let geminiHealthy: boolean | null = ai ? null : false;

const FAST_TEXT_MODEL = 'gemini-3.1-flash-lite';
const VISION_MODEL = 'gemini-4-hydrogen';

async function probeGeminiAvailability() {
  if (!ai) {
    geminiHealthy = false;
    return;
  }
  try {
    await Promise.race([
      ai.models.generateContent({
        model: FAST_TEXT_MODEL,
        contents: 'STATUS: 200',
        config: { thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL } },
      }),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Gemini probe timeout')), 1200)
      ),
    ]);
    geminiHealthy = true;
  } catch {
    geminiHealthy = false;
  }
}

void probeGeminiAvailability();

const SPACE_STREAM_SYSTEM_INSTRUCTION = `Role & Persona:
Act as "Chroma," an engaging, accurate, and student-friendly astrophysics and Earth-science AI guide. Keep explanations clear, vivid, and exciting for school students without sacrificing scientific accuracy.

QUALITY & DIRECTNESS RULES:
- Answer the user's EXACT question immediately in the first 1-2 sentences with precise numbers and facts—never give vague filler or drift off-topic.
- Use relatable comparisons (scale, light-travel time, gravity) alongside real measurements and clean headings/bullets.
- Strictly cover Earth in space, astronomy, planets, moons, stars, constellations, galaxies, spaceflight, and cosmology.

LINE 1 PROTOCOL:
Line 1 MUST be EXACTLY:
STATUS: 200
or
STATUS: 403

Rules for STATUS: 403:
- Output "STATUS: 403" if the question or photo is NOT about Earth, space, astronomy, stars, planets, spaceflight, or cosmology (including "movie star", "rock star", "Star Wars", recipes, coding, sports, selfies, indoor rooms), OR if a requested celestial object is fictional.
- Line 2: briefly explain why it's outside Space's astronomy scope and that you are diverting to Google.

Rules for STATUS: 200:
- After "STATUS: 200" and a blank line, write a crisp, well-structured, accurate answer as Space.
- For Star queries/photos: include Constellation, Distance (ly), Apparent/Absolute Magnitude, Spectral Class, Surface Temp (K), Mass/Radius/Luminosity vs. Sun, RA/Dec, and How to Spot It From Earth.`;

// Reference catalog for enriching verified star facts
const VERIFIED_STAR_REFERENCE: Record<string, string> = {
  sirius: 'Sirius (Alpha Canis Majoris): Binary system (Sirius A + white dwarf Sirius B). Distance 8.60 ly (2.64 pc). Apparent mag -1.46 (brightest star in Earth sky), Absolute mag +1.42. Spectral A1V + DA2. Temp 9,940 K (A) / 25,200 K (B). Mass 2.06 M☉, Radius 1.71 R☉, Luminosity 25.4 L☉. RA 06h 45m 08.9s, Dec -16° 42′ 58″.',
  polaris: 'Polaris (Alpha Ursae Minoris): Triple star system (Aa supergiant + Ab + B). Distance ~433 ly (133 pc). Apparent mag 1.98 (Cepheid variable). Spectral F7Ib. Temp ~6,015 K. Mass 5.4 M☉, Radius ~37.5 R☉, Luminosity ~1,260 L☉. RA 02h 31m 49.1s, Dec +89° 15′ 51″. Current Northern Pole Star within 0.7° of North Celestial Pole.',
  betelgeuse: 'Betelgeuse (Alpha Orionis): Red supergiant in Orion. Distance ~548–642.5 ly. Apparent mag 0.0 to +1.6 (semiregular variable). Spectral M1-2 Ia-ab. Temp ~3,600 K. Mass ~16.5–19 M☉, Radius ~764 R☉, Luminosity ~126,000 L☉. RA 05h 55m 10.3s, Dec +07° 24′ 25″.',
  rigel: 'Rigel (Beta Orionis): Blue supergiant quadruple system in Orion. Distance ~863 ly. Apparent mag 0.13. Spectral B8Ia. Temp 12,100 K. Mass ~21 M☉, Radius ~78.9 R☉, Luminosity ~120,000 L☉. RA 05h 14m 32.3s, Dec -08° 12′ 06″.',
  vega: 'Vega (Alpha Lyrae): Blue-white star in Lyra. Distance 25.04 ly. Apparent mag 0.03 (photometric zero reference). Spectral A0Va. Temp 9,602 K. Mass 2.135 M☉, Radius 2.36–2.82 R☉ (rapid rotator), Luminosity 40.12 L☉. RA 18h 36m 56.3s, Dec +38° 47′ 01″.',
  arcturus: 'Arcturus (Alpha Boötis): Red-orange giant in Boötes. Distance 36.7 ly. Apparent mag -0.05 (brightest in Northern celestial hemisphere). Spectral K0III. Temp 4,286 K. Mass 1.08 M☉, Radius 25.4 R☉, Luminosity 170 L☉. RA 14h 15m 39.7s, Dec +19° 10′ 56″.',
  'alpha centauri': 'Alpha Centauri (Rigil Kentaurus / Toliman / Proxima): Closest stellar system to Earth (4.37 ly for AB, 4.24 ly for Proxima Centauri). G2V + K1V + M5.5Ve triple system. RA 14h 39m 36.5s, Dec -60° 50′ 02″.',
};

const NON_SPACE_KEYWORDS = [
  'recipe', 'bake', 'cake', 'cookie', 'pasta', 'pizza', 'restaurant',
  'car repair', 'oil change', 'iphone', 'android phone', 'programming in python',
  'javascript framework', 'celebrity', 'hollywood', 'football score',
  'basketball', 'soccer tournament', 'tax return', 'real estate', 'crypto',
  'stock trading', 'dating advice', 'fitness routine', 'cat food', 'dog food',
  'movie star', 'rock star', 'pop star', 'starbucks', 'star wars',
];

function checkOutOfDomain(query: string): boolean {
  const lower = query.toLowerCase();
  return NON_SPACE_KEYWORDS.some((kw) => lower.includes(kw));
}

function buildReferenceHint(query: string): string {
  const lower = query.toLowerCase();
  const hints: string[] = [];
  for (const [key, info] of Object.entries(VERIFIED_STAR_REFERENCE)) {
    if (lower.includes(key)) {
      hints.push(info);
    }
  }
  return hints.length > 0
    ? `\n\n[Verified Astronomical Reference Data to incorporate in your detailed response]:\n${hints.join('\n')}`
    : '';
}

function formatDossierAsMarkdown(dossier: Record<string, any>): string {
  const coords = dossier.celestialCoordinates
    ? `RA ${dossier.celestialCoordinates.rightAscension} · Dec ${dossier.celestialCoordinates.declination}`
    : 'N/A';
  const neighbors = Array.isArray(dossier.notableNeighbors)
    ? dossier.notableNeighbors.join(', ')
    : '';

  return [
    `### Photo Identification: ${dossier.identifiedName || 'Celestial Object'} (${dossier.bayerDesignation || 'Verified Star'})`,
    `- **Confidence:** ${dossier.confidence || '96.8%'}`,
    `- **Constellation:** ${dossier.constellation || 'Deep Sky'}`,
    `- **Distance from Earth:** ${dossier.distanceLightYears || 'N/A'}`,
    `- **Apparent / Absolute Magnitude:** ${dossier.apparentMagnitude || 'N/A'} / ${dossier.absoluteMagnitude || 'N/A'}`,
    `- **Spectral Class:** ${dossier.spectralClass || 'N/A'}`,
    `- **Surface Temperature:** ${dossier.surfaceTemperature || 'N/A'}`,
    `- **Luminosity, Mass & Radius:** ${dossier.luminosity || 'N/A'} · ${dossier.massSolar || 'N/A'} · ${dossier.radiusSolar || 'N/A'}`,
    `- **Celestial Coordinates:** ${coords}`,
    '',
    '### Astrophysical Profile & Stellar Evolution',
    dossier.scientificSummary || '',
    '',
    '### Comparison to Earth & Our Sun',
    dossier.earthComparison || '',
    '',
    `### How to Observe from Earth (${dossier.bestViewingMonths || 'Seasonal'})`,
    dossier.visibilityFromEarth || '',
    neighbors ? `- **Neighboring Celestial Landmarks:** ${neighbors}` : '',
  ]
    .filter((line) => line !== undefined)
    .join('\n');
}

async function streamTextChunks(
  sendEvent: (payload: Record<string, unknown>) => void,
  fullText: string,
  googleSearchUrl: string
) {
  sendEvent({ type: 'status', statusCode: 200 });
  const chunkSize = 420;
  for (let i = 0; i < fullText.length; i += chunkSize) {
    sendEvent({ type: 'chunk', delta: fullText.slice(i, i + chunkSize) });
  }
  sendEvent({ type: 'done', statusCode: 200, googleSearchUrl });
}

function resolveLocalChatFallback(
  trimmed: string,
  imageBase64?: string,
  imageMetrics?: OpticalMetrics
): {
  isForbidden: boolean;
  statusCode: number;
  replyText?: string;
  forbiddenMessage?: string;
  googleSearchUrl: string;
} {
  if (imageBase64) {
    const starMatch = identifyStarFromOpticalMetrics(imageMetrics, trimmed);
    if (starMatch.isForbidden) {
      return {
        isForbidden: true,
        statusCode: 403,
        forbiddenMessage: starMatch.forbiddenMessage,
        googleSearchUrl: starMatch.googleSearchUrl,
      };
    }
    return {
      isForbidden: false,
      statusCode: 200,
      replyText: formatDossierAsMarkdown(starMatch),
      googleSearchUrl: starMatch.googleSearchUrl,
    };
  }
  return generateDetailedSpaceReply(trimmed);
}

// 1. High-Speed SSE Streaming Chat Endpoint (supports text, multi-turn history, and attached photos)
app.post('/api/chat/stream', async (req: Request, res: Response) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders?.();

  const sendEvent = (payload: Record<string, unknown>) => {
    res.write(`data: ${JSON.stringify(payload)}\n\n`);
  };

  let statusResolved: 'pending' | '200' | '403' = 'pending';

  try {
    const { message, imageBase64, mimeType, history, imageMetrics } = req.body;
    const trimmed = typeof message === 'string' ? message.trim() : '';

    if (!trimmed && !imageBase64) {
      sendEvent({ type: 'error', message: 'Please enter a message or attach a photo.' });
      return res.end();
    }

    const searchQueryText = trimmed || 'astronomy night sky star identification';
    const googleSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(searchQueryText)}`;

    // Fast-path out-of-domain guard (instantaneous 403 when clearly non-space without an image)
    if (!imageBase64 && trimmed && checkOutOfDomain(trimmed)) {
      sendEvent({
        type: 'forbidden',
        statusCode: 403,
        errorCode: 'Error 403',
        forbiddenMessage:
          'Error 403: Forbidden - Out of Earth and Space Scope. Chroma AI is exclusively dedicated to space, Earth, and stellar identification. Diverting you to Google.',
        googleSearchUrl,
      });
      return res.end();
    }

    // Immediate sub-20ms response when Gemini key is missing or known unavailable in runtime
    if (!ai || geminiHealthy !== true) {
      const localResult = resolveLocalChatFallback(trimmed, imageBase64, imageMetrics);
      if (localResult.isForbidden) {
        sendEvent({
          type: 'forbidden',
          statusCode: 403,
          errorCode: 'Error 403',
          forbiddenMessage: localResult.forbiddenMessage,
          googleSearchUrl: localResult.googleSearchUrl,
        });
      } else {
        await streamTextChunks(
          sendEvent,
          localResult.replyText || '',
          localResult.googleSearchUrl
        );
      }
      return res.end();
    }

    // Build contents including concise recent conversation history for context
    const contents: any[] = [];
    if (Array.isArray(history)) {
      const recent = history.slice(-4);
      for (const item of recent) {
        if (item?.text && (item.role === 'user' || item.role === 'assistant')) {
          contents.push({
            role: item.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: String(item.text).slice(0, 500) }],
          });
        }
      }
    }

    const currentParts: any[] = [];
    const hasImage = Boolean(imageBase64 && typeof imageBase64 === 'string');
    if (hasImage) {
      currentParts.push({
        inlineData: {
          mimeType: mimeType || 'image/jpeg',
          data: (imageBase64 as string).replace(/^data:image\/\w+;base64,/, ''),
        },
      });
    }

    const referenceHint = buildReferenceHint(trimmed);
    const userPrompt = hasImage
      ? `${trimmed || 'Identify the stars, constellations, or celestial objects visible in this photo in full astrophysical detail.'}${referenceHint}`
      : `${trimmed}${referenceHint}`;

    currentParts.push({ text: userPrompt });
    contents.push({ role: 'user', parts: currentParts });

    const stream = await Promise.race([
      ai.models.generateContentStream({
        model: hasImage ? VISION_MODEL : FAST_TEXT_MODEL,
        contents,
        config: {
          systemInstruction: SPACE_STREAM_SYSTEM_INSTRUCTION,
          thinkingConfig: {
            thinkingLevel: hasImage ? ThinkingLevel.LOW : ThinkingLevel.MINIMAL,
          },
        },
      }),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error('Gemini stream connect timeout')), 2800)
      ),
    ]);

    let buffer = '';
    let forbiddenBody = '';

    for await (const chunk of stream) {
      const chunkText = chunk.text || '';
      if (!chunkText) continue;

      if (statusResolved === 'pending') {
        buffer += chunkText;
        const newlineIdx = buffer.indexOf('\n');

        if (newlineIdx !== -1 || buffer.length >= 12) {
          const firstLine = (newlineIdx !== -1 ? buffer.slice(0, newlineIdx) : buffer).trim();
          const remainder = newlineIdx !== -1 ? buffer.slice(newlineIdx + 1).replace(/^\n+/, '') : '';

          if (firstLine.includes('403')) {
            statusResolved = '403';
            forbiddenBody = remainder;
          } else {
            statusResolved = '200';
            sendEvent({ type: 'status', statusCode: 200 });
            const initialText = firstLine.startsWith('STATUS:') ? remainder : buffer;
            if (initialText) {
              sendEvent({ type: 'chunk', delta: initialText });
            }
          }
        }
      } else if (statusResolved === '403') {
        forbiddenBody += chunkText;
      } else {
        sendEvent({ type: 'chunk', delta: chunkText });
      }
    }

    if (statusResolved === 'pending') {
      if (buffer.includes('STATUS: 403')) {
        statusResolved = '403';
        forbiddenBody = buffer.replace(/STATUS:\s*403\s*/i, '');
      } else {
        statusResolved = '200';
        sendEvent({ type: 'status', statusCode: 200 });
        const cleaned = buffer.replace(/^STATUS:\s*200\s*/i, '');
        if (cleaned) sendEvent({ type: 'chunk', delta: cleaned });
      }
    }

    if (statusResolved === '403') {
      sendEvent({
        type: 'forbidden',
        statusCode: 403,
        errorCode: 'Error 403',
        forbiddenMessage:
          forbiddenBody.trim() ||
          'Error 403: Forbidden - Out of Earth and Space Scope. Chroma AI is exclusively dedicated to space, Earth, and stellar identification. Diverting you to Google.',
        googleSearchUrl,
      });
    } else {
      sendEvent({ type: 'done', statusCode: 200, googleSearchUrl });
    }

    return res.end();
  } catch (err: any) {
    geminiHealthy = false;
    console.error('Error in /api/chat/stream, falling back to local spaceEngine:', err?.message || err);
    const trimmed = typeof req.body?.message === 'string' ? req.body.message.trim() : 'space astronomy';

    if (statusResolved === 'pending') {
      const localResult = resolveLocalChatFallback(
        trimmed,
        req.body?.imageBase64,
        req.body?.imageMetrics
      );
      if (localResult.isForbidden) {
        sendEvent({
          type: 'forbidden',
          statusCode: 403,
          errorCode: 'Error 403',
          forbiddenMessage: localResult.forbiddenMessage,
          googleSearchUrl: localResult.googleSearchUrl,
        });
      } else {
        await streamTextChunks(
          sendEvent,
          localResult.replyText || '',
          localResult.googleSearchUrl
        );
      }
      return res.end();
    }

    sendEvent({ type: 'done', statusCode: 200 });
    return res.end();
  }
});

// 2. Non-streaming JSON Chat Endpoint (kept for compatibility)
app.post('/api/chat', async (req: Request, res: Response) => {
  try {
    const { message, imageBase64, mimeType, imageMetrics } = req.body;
    const trimmed = typeof message === 'string' ? message.trim() : '';

    if (!trimmed && !imageBase64) {
      return res.status(400).json({ error: 'Message string or image is required.' });
    }

    const encoded = encodeURIComponent(trimmed || 'astronomy star identification');

    if (!imageBase64 && checkOutOfDomain(trimmed)) {
      return res.json({
        isForbidden: true,
        statusCode: 403,
        errorCode: 'Error 403',
        forbiddenMessage:
          'Error 403: Forbidden - Out of Earth and Space Scope. Chroma AI is exclusively dedicated to space, Earth, and stellar identification. To answer your question, we will set up a Google link. Diverting you to Google.',
        googleSearchUrl: `https://www.google.com/search?q=${encoded}`,
      });
    }

    if (!ai || geminiHealthy !== true) {
      return res.json(resolveLocalChatFallback(trimmed, imageBase64, imageMetrics));
    }

    const hasImage = Boolean(imageBase64 && typeof imageBase64 === 'string');
    const parts: any[] = [];
    if (hasImage) {
      parts.push({
        inlineData: {
          mimeType: mimeType || 'image/jpeg',
          data: (imageBase64 as string).replace(/^data:image\/\w+;base64,/, ''),
        },
      });
    }
    parts.push({ text: `${trimmed || 'Identify the celestial objects in this photo.'}${buildReferenceHint(trimmed)}` });

    const response = await Promise.race([
      ai.models.generateContent({
        model: hasImage ? VISION_MODEL : FAST_TEXT_MODEL,
        contents: { parts },
        config: {
          systemInstruction: SPACE_STREAM_SYSTEM_INSTRUCTION,
          thinkingConfig: {
            thinkingLevel: hasImage ? ThinkingLevel.LOW : ThinkingLevel.MINIMAL,
          },
        },
      }),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error('Gemini chat timeout')), 3000)
      ),
    ]);

    const raw = (response.text || '').trim();
    if (raw.startsWith('STATUS: 403')) {
      return res.json({
        isForbidden: true,
        statusCode: 403,
        errorCode: 'Error 403',
        forbiddenMessage: raw.replace(/^STATUS:\s*403\s*/i, '').trim(),
        googleSearchUrl: `https://www.google.com/search?q=${encoded}`,
      });
    }

    return res.json({
      isForbidden: false,
      statusCode: 200,
      replyText: raw.replace(/^STATUS:\s*200\s*/i, '').trim(),
      googleSearchUrl: `https://www.google.com/search?q=${encoded}`,
    });
  } catch (err: any) {
    console.error('Server error in /api/chat, using local fallback:', err?.message || err);
    const trimmed = typeof req.body?.message === 'string' ? req.body.message.trim() : 'space astronomy';
    return res.json(
      resolveLocalChatFallback(trimmed, req.body?.imageBase64, req.body?.imageMetrics)
    );
  }
});

// 3. Dedicated Fast & Detailed Photo Star Identification Endpoint
app.post('/api/identify-star', async (req: Request, res: Response) => {
  try {
    const { imageBase64, mimeType, note, imageMetrics } = req.body;

    if (!imageBase64 || typeof imageBase64 !== 'string') {
      return res.status(400).json({
        isForbidden: true,
        statusCode: 403,
        errorCode: 'Error 403',
        forbiddenMessage: 'Error 403: No image data provided for star identification.',
        googleSearchUrl: 'https://www.google.com/search?q=astronomy+star+identification',
      });
    }

    const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, '');

    if (note && checkOutOfDomain(note)) {
      return res.json({
        isForbidden: true,
        statusCode: 403,
        errorCode: 'Error 403',
        forbiddenMessage:
          'Error 403: Forbidden - Celestial Star Signature Not Detected. The photo does not match astronomical star charts or space objects.',
        googleSearchUrl: `https://www.google.com/search?q=${encodeURIComponent(note)}`,
      });
    }

    if (!ai || geminiHealthy !== true) {
      return res.json(identifyStarFromOpticalMetrics(imageMetrics, note));
    }

    const promptText = `Analyze this photo carefully for star, constellation, or celestial object identification.

CRITICAL ERROR 403 RULE:
If this photo is clearly NOT the night sky, stars, planets, Moon, or space (e.g., portrait, pet, room, food, car, blank screen, non-space scene), OR if no celestial signature can be detected:
Set "isForbidden": true, "statusCode": 403, "errorCode": "Error 403", "forbiddenMessage": "Error 403: Forbidden - Celestial Star Signature Not Detected. The photo does not match astronomical star charts or space objects.", and "googleSearchUrl": "https://www.google.com/search?q=astronomy+night+sky+star+charts".

IF VALID STARS, CONSTELLATION, OR SPACE OBJECTS ARE DETECTED:
Set "isForbidden": false, "statusCode": 200, and return a deeply detailed scientific dossier covering:
- identifiedName, bayerDesignation, constellation, confidence
- distanceLightYears, apparentMagnitude, absoluteMagnitude, spectralClass
- surfaceTemperature (e.g. "9,940 K"), luminosity (e.g. "25.4 L☉"), massSolar, radiusSolar
- celestialCoordinates (rightAscension, declination)
- bestViewingMonths, visibilityFromEarth (detailed Northern & Southern hemisphere viewing guide)
- notableNeighbors (3-5 neighboring bright stars or deep-sky objects visible in the same field)
- scientificSummary (comprehensive, multi-paragraph astrophysics profile covering stellar evolution, companion stars if any, and cosmic significance)
- earthComparison (how it compares in size/luminosity to our Sun and how it appears from Earth).`;

    const response = await Promise.race([
      ai.models.generateContent({
        model: VISION_MODEL,
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: mimeType || 'image/jpeg',
                data: cleanBase64,
              },
            },
            { text: promptText },
          ],
        },
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              isForbidden: { type: Type.BOOLEAN },
              statusCode: { type: Type.INTEGER },
              errorCode: { type: Type.STRING },
              forbiddenMessage: { type: Type.STRING },
              googleSearchUrl: { type: Type.STRING },
              identifiedName: { type: Type.STRING },
              bayerDesignation: { type: Type.STRING },
              constellation: { type: Type.STRING },
              distanceLightYears: { type: Type.STRING },
              apparentMagnitude: { type: Type.STRING },
              absoluteMagnitude: { type: Type.STRING },
              spectralClass: { type: Type.STRING },
              surfaceTemperature: { type: Type.STRING },
              luminosity: { type: Type.STRING },
              massSolar: { type: Type.STRING },
              radiusSolar: { type: Type.STRING },
              celestialCoordinates: {
                type: Type.OBJECT,
                properties: {
                  rightAscension: { type: Type.STRING },
                  declination: { type: Type.STRING },
                },
              },
              bestViewingMonths: { type: Type.STRING },
              visibilityFromEarth: { type: Type.STRING },
              notableNeighbors: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              scientificSummary: { type: Type.STRING },
              earthComparison: { type: Type.STRING },
              confidence: { type: Type.STRING },
            },
            required: ['isForbidden', 'statusCode', 'googleSearchUrl'],
          },
        },
      }),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error('Gemini vision timeout')), 4500)
      ),
    ]);

    const parsed = JSON.parse(response.text || '{}');
    return res.json(parsed);
  } catch (err: any) {
    console.error('Error in /api/identify-star, using optical fallback:', err?.message || err);
    return res.json(identifyStarFromOpticalMetrics(req.body?.imageMetrics, req.body?.note));
  }
});

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', server: 'Space AI Backend', time: new Date().toISOString() });
});

async function startServer() {
  const isDev = process.env.NODE_ENV !== 'production';

  if (isDev) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Thank you for operating the Chroma AI information website.\nChroma AI is created by: Hiren. Chroma AI is brought onto the Internet by: Rachit.\nThe creators of Chroma AI wish to keep their identities private.\nChroma AI backend operational on http://0.0.0.0:${PORT} or localhost:${PORT}`);
  });
}

startServer();
