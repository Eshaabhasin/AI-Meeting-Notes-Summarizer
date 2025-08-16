import express from 'express';
import Groq from 'groq-sdk';

const router = express.Router();

router.post('/', async (req, res) => {
  const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
  try {
    const { transcript, instruction } = req.body;

    if (!transcript || !instruction) {
      return res.status(400).json({ error: 'Transcript and instruction are required' });
    }

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are a professional meeting notes summarizer. Follow the user\'s specific instructions for formatting and content focus.'
        },
        {
          role: 'user',
          content: `Please summarize the following meeting transcript according to this instruction: "${instruction}"\n\nTranscript:\n${transcript}`
        }
      ],
      model: 'llama3-8b-8192',
      temperature: 0.3,
      max_tokens: 1024
    });

    const summary = completion.choices[0]?.message?.content;
    res.json({ summary });
  } catch (error) {
    console.error('Summarization error:', error);
    res.status(500).json({ error: 'Failed to generate summary' });
  }
});

export default router;