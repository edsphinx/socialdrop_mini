// app/api/test-frame/route.ts
import { NextRequest, NextResponse } from "next/server";

// Manejador para la carga inicial del Frame (GET)
export async function GET(request: NextRequest) {
  const frameHtml = `
          <!DOCTYPE html>
          <html>
              <head>
                  <title>Test Frame</title>
                  <meta property="fc:frame" content="vNext" />
                  <meta property="fc:frame:image" content="https://i.imgur.com/Vb2iG6A.png" />
                  <meta property="fc:frame:button:1" content="¡Funciona!" />
                  <meta property="fc:frame:post_url" content="${process.env.NEXT_PUBLIC_HOST}/api/test-frame/action" />
              </head>
          </html>
      `;
  return new Response(frameHtml, { headers: { "Content-Type": "text/html" } });
}

// Manejador para los clics en los botones (POST)
export async function POST(request: NextRequest) {
  // Por ahora, solo mostraremos una imagen de "éxito"
  const successHtml = `
          <!DOCTYPE html>
          <html>
              <head>
                  <title>Test Frame Action</title>
                  <meta property="fc:frame" content="vNext" />
                  <meta property="fc:frame:image" content="https://i.imgur.com/fNEeL6v.png" />
                  <meta property="fc:frame:button:1" content="¡Volver!" />
                  <meta property="fc:frame:post_url" content="${process.env.NEXT_PUBLIC_HOST}/api/test-frame" />
              </head>
          </html>
      `;
  return new Response(successHtml, { headers: { "Content-Type": "text/html" } });
}
