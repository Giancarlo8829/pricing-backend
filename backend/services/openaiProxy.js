const axios = require('axios');

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

exports.chat = async (messages) => {
  if(!OPENAI_API_KEY) throw new Error('OpenAI API key not set');

  const body = {
    model: 'gpt-4o-mini',
    messages,
    max_tokens: 800
  };

  const r = await axios.post(OPENAI_API_URL, body, {
    headers: {
      'Authorization': `Bearer ${OPENAI_API_KEY}`,
      'Content-Type': 'application/json'
    }
  });

  return r.data;
}
