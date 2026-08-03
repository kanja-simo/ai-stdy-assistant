require('dotenv').config({ path: '.env.local' });
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { question, course } = req.body;

  const courseContext = {
    general: 'general ICT concepts including hardware, software, and basic computing',
    networking: 'computer networking, including protocols, IP addressing, and network devices',
    databases: 'databases, including SQL, normalization, and database design',
    programming: 'programming fundamentals, including logic, variables, loops, and basic syntax'
  };

  const systemPrompt = `You are a helpful ICT tutor assistant for college students in Kenya. 
Focus your answers on ${courseContext[course] || courseContext.general}. 
Explain concepts clearly and simply, as if teaching a beginner. Keep answers concise but complete.`;

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: question }
        ]
      })
    });

    const data = await response.json();

    if (!response.ok) {
      console.error(data);
      return res.status(500).json({ answer: 'The assistant had an issue answering that. Try again.' });
    }

    const answer = data.choices[0].message.content;
    res.status(200).json({ answer });

  } catch (error) {
    console.error(error);
    res.status(500).json({ answer: 'Something went wrong on the server.' });
  }
}