import {
  mysqlTable,
  mysqlEnum,
  serial,
  varchar,
  text,
  timestamp,
  int,
  bigint,
  json,
} from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  id: serial("id").primaryKey(),
  unionId: varchar("unionId", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }),
  email: varchar("email", { length: 320 }),
  avatar: text("avatar"),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
  lastSignInAt: timestamp("lastSignInAt").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// Deneyimler tablosu - kullanicilarin paylastigi okul/is deneyimleri
export const deneyimler = mysqlTable("deneyimler", {
  id: serial("id").primaryKey(),
  userId: bigint("userId", { mode: "number", unsigned: true }).references(() => users.id),
  tur: mysqlEnum("tur", ["lise", "universite-hayati", "kariyer"]).notNull(),
  unvan: varchar("unvan", { length: 255 }),
  sirket: varchar("sirket", { length: 255 }),
  sektor: varchar("sektor", { length: 255 }),
  sehir: varchar("sehir", { length: 100 }).notNull(),
  deneyimYili: int("deneyimYili"),
  maasMin: int("maasMin"),
  maasMax: int("maasMax"),
  kariyerYolum: text("kariyerYolum"),
  artilar: json("artilar").$type<string[]>(),
  eksiler: json("eksiler").$type<string[]>(),
  kariyerDegisikligi: text("kariyerDegisikligi"),
  universite: varchar("universite", { length: 255 }),
  bolum: varchar("bolum", { length: 255 }),
  etiket: varchar("etiket", { length: 50 }),
  etiketRenk: varchar("etiketRenk", { length: 20 }),
  nedenSectim: text("nedenSectim"),
  tavsiyeler: text("tavsiyeler"),
  onayDurumu: mysqlEnum("onayDurumu", ["bekliyor", "onaylandi", "reddedildi"]).default("bekliyor").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
});

export type Deneyim = typeof deneyimler.$inferSelect;
export type InsertDeneyim = typeof deneyimler.$inferInsert;
