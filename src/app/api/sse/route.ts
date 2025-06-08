import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      controller.enqueue(encoder.encode("data: Connected to SSE\n\n"));

      let count = 0;
      const interval = setInterval(() => {
        controller.enqueue(encoder.encode(`data: Message #${++count}\n\n`));
        if (count >= 5) {
          clearInterval(interval);
          controller.close(); 
        }
      }, 1000);
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}