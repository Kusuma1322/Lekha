export const config = { runtime: 'edge' };

export default async function handler(req) {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
    });
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405 });
  }

  try {
    const { prompt } = await req.json();
    if (!prompt || prompt.trim().length < 3) {
      return new Response(JSON.stringify({ error: 'Prompt too short' }), { status: 400 });
    }

    const anthropicRes = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1200,
        system: `You are a cinematic video scene generator. Given a user prompt, generate exactly 6 scenes for an animated video. Respond ONLY with a valid JSON array — no markdown, no explanation, no backticks.

Each scene object must have:
- "title": string, 5-7 words, punchy and cinematic
- "description": string, 18-25 words, vivid sensory detail
- "palette": integer 0-6 (maps to a visual color theme)
- "animation": one of "fadeSlide", "zoom", "glitch", "typewriter", "particles", "wave"
- "mood": one of "epic", "calm", "dark", "bright", "mysterious", "dreamy"

Example: [{"title":"City wakes at golden dawn","description":"Warm amber light cascades over steel towers as thousands of tiny figures stream from underground stations below.","palette":2,"animation":"zoom","mood":"epic"}]`,
        messages: [{ role: 'user', content: prompt.trim() }],
      }),
    });

    if (!anthropicRes.ok) {
      const errText = await anthropicRes.text();
      return new Response(JSON.stringify({ error: 'AI API error', detail: errText }), { status: 500 });
    }

    const data = await anthropicRes.json();
    const raw = data.content.map(b => b.text || '').join('');
    const clean = raw.replace(/```json|```/g, '').trim();
    const scenes = JSON.parse(clean);

    return new Response(JSON.stringify({ scenes }), {
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: 'Server error', detail: err.message }), {
      status: 500,
      headers: { 'Access-Control-Allow-Origin': '*' },
    });
  }
}
