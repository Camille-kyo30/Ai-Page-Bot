const axios = require('axios');

async function callGeminiAPI(prompt) {
  const cleanPrompt = prompt?.trim();

  if (!cleanPrompt) {
    throw new Error('Prompt is required');
  }

  try {
    const { data } = await axios.get(
      'https://gemini-yvcl.onrender.com/api/ai/chat',
      {
        params: {
          prompt: cleanPrompt,
          id: 40
        },
        timeout: 30000
      }
    );

    const response = typeof data?.response === 'string'
      ? data.response.trim()
      : null;

    if (!response) {
      throw new Error('Gemini API returned an empty or invalid response');
    }

    return response;
  } catch (error) {
    if (error.code === 'ECONNABORTED') {
      throw new Error('Gemini API call timed out');
    }

    if (error.response) {
      throw new Error(`Gemini API call failed: HTTP ${error.response.status}`);
    }

    throw new Error(`Gemini API call failed: ${error.message}`);
  }
}

module.exports = { callGeminiAPI };
