import { NextResponse } from "next/server";
import { localEvaluator } from "@/lib/vocab/evaluator";
import type { EvaluationRequest } from "@/lib/vocab/types";

/**
 * POST /api/evaluate
 *
 * Evaluation API route. Currently uses the local evaluator.
 * Architected to support external providers (OpenAI, Gemini)
 * via a `provider` field in the request body.
 *
 * Request body: EvaluationRequest & { provider?: "local" | "openai" | "gemini" }
 * Response:     AIEvaluation
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { word, userSentence, userSynonym, userAntonym } = body as EvaluationRequest;

    if (!word || (!userSentence && !userSynonym && !userAntonym)) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Future: check body.provider and route to OpenAI/Gemini
    // For now, always use local evaluator
    const evaluation = await localEvaluator.evaluate({
      word,
      userSentence: userSentence || "",
      userSynonym: userSynonym || "",
      userAntonym: userAntonym || "",
    });

    return NextResponse.json(evaluation);
  } catch (error) {
    console.error("[/api/evaluate] Error:", error);
    return NextResponse.json(
      { error: "Evaluation failed" },
      { status: 500 }
    );
  }
}
