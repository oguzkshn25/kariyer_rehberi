import { Hono } from "hono";
import { bodyLimit } from "hono/body-limit";
import type { HttpBindings } from "@hono/node-server";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { appRouter } from "./router";
import { createContext } from "./context";
import { env } from "./lib/env";

const app = new Hono<{ Bindings: HttpBindings }>();

app.use(bodyLimit({ maxSize: 50 * 1024 * 1024 }));

app.post('/api/auth/credentials', async (c) => {
  try {
    const body = await c.req.json();
    const provider = String(body.provider ?? '').trim();
    const email = String(body.email ?? '').trim();
    const password = String(body.password ?? '');
    const providerId = String(body.providerId ?? '').trim();

    const isEduEmail = /^[^\s@]+@[^\s@]+\.edu$/i.test(email);
    const isLinkedinUrl = /^https:\/\/(www\.)?linkedin\.com\/in\/[A-Za-z0-9_-]+\/?$/i.test(providerId);

    if (provider === 'password') {
      if (!isEduEmail) {
        return c.json({ error: 'Lütfen geçerli bir .edu e-posta adresi girin.' }, 400);
      }
      if (password.length < 6) {
        return c.json({ error: 'Şifre en az 6 karakter olmalıdır.' }, 400);
      }
      if (!providerId) {
        return c.json({ error: 'Sağlayıcı kimliği geçersiz.' }, 400);
      }
    } else if (provider === 'linkedin') {
      if (!isLinkedinUrl) {
        return c.json({ error: 'Lütfen geçerli bir LinkedIn profil URLsi girin.' }, 400);
      }
    } else {
      return c.json({ error: 'Geçersiz oturum açma yöntemi.' }, 400);
    }

    return c.json({
      ok: true,
      message: 'Firebase uyumlu giriş verisi alındı.',
      payload: {
        provider,
        email: provider === 'password' ? email : '',
        password: provider === 'password' ? password : '',
        providerId,
      },
    });
  } catch (error) {
    return c.json({ error: 'Geçersiz istek verisi.' }, 400);
  }
});

app.use("/api/trpc/*", async (c) => {
  return fetchRequestHandler({
    endpoint: "/api/trpc",
    req: c.req.raw,
    router: appRouter,
    createContext,
  });
});
app.all("/api/*", (c) => c.json({ error: "Not Found" }, 404));

export default app;

if (env.isProduction) {
  const { serve } = await import("@hono/node-server");
  const { serveStaticFiles } = await import("./lib/vite");
  serveStaticFiles(app);

  const port = parseInt(process.env.PORT || "3000");
  serve({ fetch: app.fetch, port }, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}
