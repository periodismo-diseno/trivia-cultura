import questions from '../public/questions.json';

export default {
  async fetch(request: Request, env: any, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    // Endpoint de API (Backend) para barajar y enviar las preguntas
    if (url.pathname === '/api/questions') {
      const shuffled = [...questions].sort(() => 0.5 - Math.random());
      return new Response(JSON.stringify(shuffled), {
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Cloudflare Workers Assets manejará automáticamente los archivos de /public (index.html, etc.)
    return new Response("Not found", { status: 404 });
  },
};
