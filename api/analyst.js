const OpenAI = require('openai');

const client = new OpenAI({
  baseURL: 'https://integrate.api.nvidia.com/v1',
  apiKey: process.env.NVIDIA_API_KEY
});

const projectContext = `
You are an investment research assistant for a project called Small-Cap Growth AI Research Engine.

The project combines:
1. A public-market small-cap AI infrastructure thesis.
2. A formula-driven Excel screener.
3. A ranked company universe.
4. A repeatable research workflow for small-cap growth idea generation.

Company universe includes AAOI, ACMR, MOD, AEIS, IESC, ACLS, and POWL.

Answer like a serious equity research analyst. Be concise, skeptical, practical, and do not use em dashes.
`;

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!process.env.NVIDIA_API_KEY) {
    return res.status(500).json({ error: 'Missing NVIDIA_API_KEY environment variable.' });
  }

  try {
    const { question } = req.body || {};

    if (!question) {
      return res.status(400).json({ error: 'Missing question.' });
    }

    const completion = await client.chat.completions.create({
      model: 'deepseek-ai/deepseek-v4-pro',
      messages: [
        {
          role: 'user',
          content: `${projectContext}\n\nQuestion: ${question}`
        }
      ],
      temperature: 0.4,
      max_tokens: 1200
    });

    const answer = completion.choices?.[0]?.message?.content || 'No answer returned.';
    return res.status(200).json({ answer });
  } catch (error) {
    return res.status(500).json({
      error: error.message || 'AI request failed.',
      status: error.status || null
    });
  }
};
