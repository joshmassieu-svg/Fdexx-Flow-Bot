import { generateObject } from 'ai';
import { google } from '@ai-sdk/google';
import { z } from 'zod';

export async function POST(req: Request) {
  try {
    const { resumeDataUri } = await req.json();

    if (!resumeDataUri) {
      return new Response(JSON.stringify({ error: 'Missing resumeDataUri' }), { status: 400 });
    }

    const { object } = await generateObject({
      model: google('gemini-1.5-pro'),
      schema: z.object({
        rawText: z.string(),
        name: z.string(),
        email: z.string(),
        phone: z.string(),
        skills: z.array(z.string()),
        experience: z.array(z.object({
          title: z.string(),
          company: z.string(),
          startDate: z.string(),
          endDate: z.string(),
          description: z.string()
        })),
        education: z.array(z.object({
          degree: z.string(),
          school: z.string(),
          graduationDate: z.string()
        }))
      }),
      prompt: `Parse the following resume data and extract the information according to the schema. Extract all relevant details carefully. Resume Data: ${resumeDataUri}`,
    });

    return Response.json(object);
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: 'Error parsing resume' }), { status: 500 });
  }
}
