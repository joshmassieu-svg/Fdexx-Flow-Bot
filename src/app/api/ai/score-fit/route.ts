import { generateObject } from 'ai';
import { google } from '@ai-sdk/google';
import { z } from 'zod';

export async function POST(req: Request) {
  try {
    const { resume, screeningQuestions, jobRequirements } = await req.json();

    if (!resume || !screeningQuestions || !jobRequirements) {
      return new Response(JSON.stringify({ error: 'Missing required fields' }), { status: 400 });
    }

    const { object } = await generateObject({
      model: google('gemini-1.5-pro'),
      schema: z.object({
        score: z.number().min(0).max(100),
        autoEvaluation: z.enum(['Qualified', 'No', 'Maybe (Need Review)']),
        summary: z.string(),
        strengths: z.string(),
        weaknesses: z.string(),
        requirementMatch: z.string()
      }),
      prompt: `Score the candidate's fit for the job based on their resume and answers to screening questions.

Job Requirements:
${jobRequirements}

Candidate Resume:
${resume}

Screening Questions & Answers:
${JSON.stringify(screeningQuestions, null, 2)}
`,
    });

    return Response.json(object);
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: 'Error scoring fit' }), { status: 500 });
  }
}
