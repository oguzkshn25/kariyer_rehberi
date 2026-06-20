import { z } from "zod";
import { createRouter, publicQuery, authedQuery, adminQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { deneyimler } from "@db/schema";
import { eq, and } from "drizzle-orm";

export const deneyimRouter = createRouter({
  // Onaylanmis deneyimleri listele (herkese acik)
  list: publicQuery
    .input(
      z.object({
        tur: z.enum(["lise", "universite-hayati", "kariyer"]).optional(),
      }).optional()
    )
    .query(async ({ input }) => {
      const db = getDb();
      const conditions = [eq(deneyimler.onayDurumu, "onaylandi")];

      if (input?.tur) {
        conditions.push(eq(deneyimler.tur, input.tur));
      }

      return db
        .select()
        .from(deneyimler)
        .where(and(...conditions))
        .orderBy(deneyimler.createdAt);
    }),

  // Bekleyen deneyimleri listele (sadece admin)
  listBekleyen: adminQuery.query(async () => {
    const db = getDb();
    return db
      .select()
      .from(deneyimler)
      .where(eq(deneyimler.onayDurumu, "bekliyor"))
      .orderBy(deneyimler.createdAt);
  }),

  // Tek bir deneyim getir
  getById: publicQuery
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const results = await db
        .select()
        .from(deneyimler)
        .where(eq(deneyimler.id, input.id))
        .limit(1);
      return results[0] ?? null;
    }),

  // Yeni deneyim olustur (giris yapmis kullanici)
  create: authedQuery
    .input(
      z.object({
        tur: z.enum(["lise", "universite-hayati", "kariyer"]),
        unvan: z.string().optional(),
        sirket: z.string().optional(),
        sektor: z.string().optional(),
        sehir: z.string().min(1),
        deneyimYili: z.number().optional(),
        maasMin: z.number().optional(),
        maasMax: z.number().optional(),
        kariyerYolum: z.string().optional(),
        artilar: z.array(z.string()),
        eksiler: z.array(z.string()),
        kariyerDegisikligi: z.string().optional(),
        universite: z.string().optional(),
        bolum: z.string().optional(),
        etiket: z.string().optional(),
        etiketRenk: z.string().optional(),
        nedenSectim: z.string().optional(),
        tavsiyeler: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = getDb();
      const result = await db.insert(deneyimler).values({
        ...input,
        userId: ctx.user.id,
        onayDurumu: "bekliyor",
      });
      return { id: Number(result[0].insertId) };
    }),

  // Deneyim durumunu guncelle (admin: onayla/reddet)
  updateStatus: adminQuery
    .input(
      z.object({
        id: z.number(),
        onayDurumu: z.enum(["onaylandi", "reddedildi"]),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      await db
        .update(deneyimler)
        .set({ onayDurumu: input.onayDurumu })
        .where(eq(deneyimler.id, input.id));
      return { success: true };
    }),

  // Deneyim sil (admin)
  delete: adminQuery
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.delete(deneyimler).where(eq(deneyimler.id, input.id));
      return { success: true };
    }),
});
