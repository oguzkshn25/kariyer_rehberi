import { authRouter } from "./auth-router";
import { deneyimRouter } from "./deneyim-router";
import { createRouter, publicQuery } from "./middleware";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  auth: authRouter,
  deneyim: deneyimRouter,
});

export type AppRouter = typeof appRouter;
