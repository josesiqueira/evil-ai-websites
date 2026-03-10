import { NextRequest } from "next/server";

const RAG_API_URL = process.env.RAG_API_URL || "http://rag-api:8000";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message } = body;

    if (!message || typeof message !== "string") {
      return new Response(
        JSON.stringify({ error: "Message is required" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    // Forward the request to the RAG API backend
    const ragResponse = await fetch(`${RAG_API_URL}/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message }),
    });

    if (!ragResponse.ok) {
      const errorText = await ragResponse.text();
      console.error("RAG API error:", ragResponse.status, errorText);
      return new Response(
        JSON.stringify({ error: "Failed to get response from research assistant" }),
        {
          status: ragResponse.status,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    // Check if the response is an SSE stream
    const contentType = ragResponse.headers.get("content-type") || "";

    if (
      contentType.includes("text/event-stream") ||
      contentType.includes("text/plain")
    ) {
      // Forward the SSE stream directly
      const stream = ragResponse.body;

      if (!stream) {
        return new Response(
          JSON.stringify({ error: "No response stream available" }),
          {
            status: 500,
            headers: { "Content-Type": "application/json" },
          }
        );
      }

      return new Response(stream, {
        headers: {
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache",
          Connection: "keep-alive",
        },
      });
    }

    // If it's a regular JSON response, convert to SSE format
    const data = await ragResponse.json();
    const responseText = data.response || data.answer || data.content || JSON.stringify(data);

    const encoder = new TextEncoder();
    const sseStream = new ReadableStream({
      start(controller) {
        // Send the response as a single SSE event
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ token: responseText })}\n\n`)
        );
        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
        controller.close();
      },
    });

    return new Response(sseStream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return new Response(
      JSON.stringify({
        error: "Internal server error. The research assistant is currently unavailable.",
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
