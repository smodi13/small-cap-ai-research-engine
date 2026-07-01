const OpenAI = require('openai');

const researchContext = `
Project: Small-Cap Growth AI Research Engine.
Purpose: Role-specific work sample for a Small-Cap Growth Equity Strategy Associate Analyst role.
Theme: Undercovered small and mid-cap public companies exposed to AI data center infrastructure, power, cooling, networking, semiconductor equipment, and physical infrastructure bottlenecks.
Completed Excel model: formula-driven screener, score weights, source tracker, workflow tab, and AAOI deep dive.
Score weights: Revenue Growth 25%, Quality 20%, Operating Leverage 15%, AI Exposure 15%, Valuation 10%, Balance Sheet 10%, Undercoverage 5%.
Ranked universe:
1. AAOI, Applied Optoelectronics, AI data center optics / 800G transceivers, highest growth and direct AI data center exposure but execution and profitability risk remain high.
2. ACMR, ACM Research, semicap wafer cleaning / advanced packaging, strong net cash and exposure to advanced packaging and fab demand.
3. MOD, Modine Manufacturing, liquid cooling / thermal management, data center cooling demand supports the growth thesis.
4. AEIS, Advanced Energy Industries, precision power conversion, improving margins and data center computing growth link it to AI infrastructure.
5. IESC, IES Holdings, data center electrical / infrastructure services, backlog and segment commentary point to data center and high-tech manufacturing demand.
6. ACLS, Axcelis Technologies, semicap ion implantation, cyclical recovery candidate with strong gross margins and service revenue but weaker recent growth.
7. POWL, Powell Industries, power distribution / electrical infrastructure, strong earnings, backlog, and net cash with exposure to grid and commercial power infrastructure.
Use only this context. Do not invent exact financial figures or claim real-time data. If asked for precise model numbers, tell the user to download the completed Excel model.
`;

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Use POST.' });
  }

  const apiKey = process.env.NVIDIA_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Missing NVIDIA_API_KEY environment variable.' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    const question = String(body?.question || '').slice(0, 2000);

    if (!question.trim()) {
      return res.status(400).json({ error: 'Missing question.' });
    }

    const client = new OpenAI({
      baseURL: 'https://integrate.api.nvidia.com/v1',
      apiKey,
    });

    const completion = await client.chat.completions.create({
      model: 'deepseek-ai/deepseek-v4-pro',
      messages: [
        {
          role: 'system',
          content: `You are an equity research associate helping explain a small-cap growth AI infrastructure research project to a portfolio manager. Be concise, investment-oriented, specific, and skeptical. Avoid hype, AI buzzwords, and em dashes. Ground every answer in the provided project context. ${researchContext}`,
        },
        { role: 'user', content: question },
      ],
      temperature: 0.35,
      top_p: 0.9,
      max_tokens: 900,
      extra_body: { chat_template_kwargs: { thinking: false } },
      stream: false,
    });

    return res.status(200).json({ answer: completion.choices?.[0]?.message?.content || 'No answer returned.' });
  } catch (error) {
    return res.status(500).json({ error: error?.message || 'AI request failed.' });
  }
};
