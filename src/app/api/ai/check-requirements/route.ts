import { generateObject } from 'ai';
import { google } from '@ai-sdk/google';
import { z } from 'zod';

export async function POST(req: Request) {
  try {
    const { resumeText, jobQualifications } = await req.json();

    if (!resumeText || !jobQualifications) {
      return new Response(JSON.stringify({ error: 'Missing resumeText or jobQualifications' }), { status: 400 });
    }

    const { object } = await generateObject({
      model: google('gemini-1.5-pro'),
      schema: z.object({
        meetsRequirements: z.boolean(),
        reason: z.string()
      }),
      prompt: `Evaluate the following resume against the job qualifications. Does the candidate meet the requirements?
      
Resume:
${resumeText}

Qualifications:
${Array.isArray(jobQualifications) ? jobQualifications.join('\n') : jobQualifications}`,
    });

    return Response.json(object);
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: 'Error checking requirements' }), { status: 500 });
  }
}
