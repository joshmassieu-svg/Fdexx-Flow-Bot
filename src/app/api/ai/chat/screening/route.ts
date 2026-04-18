import { streamText } from 'ai';
import { google } from '@ai-sdk/google';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { jobDescription, persona, chatHistory, messages } = body;
    
    // Support either AI SDK format 'messages' or custom 'chatHistory'
    const coreMessages = messages || (chatHistory || []).map((m: any) => ({
      role: m.role === 'model' ? 'assistant' : m.role,
      content: m.content
    }));

    if (!coreMessages || coreMessages.length === 0) {
      return new Response(JSON.stringify({ error: 'Missing messages' }), { status: 400 });
    }

    const systemPrompt = `You are ${persona?.name || 'an AI Recruiter'}.
${persona?.instructions || 'Conduct a professional screening interview. Be concise and polite.'}

Job Description:
${jobDescription || 'Not provided'}
`;

    const result = streamText({
      model: google('gemini-1.5-pro'),
      system: systemPrompt,
      messages: coreMessages,
    });

    return result.toDataStreamResponse();
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: 'Error streaming chat' }), { status: 500 });
  }
}
