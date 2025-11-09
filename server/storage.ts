import { type User, type InsertUser, type SeoAnalysis, type InsertSeoAnalysis, users, seoAnalyses } from "@shared/schema";
import { eq, desc } from "drizzle-orm";
import { db } from "./db";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // SEO Analysis methods
  createSeoAnalysis(analysis: InsertSeoAnalysis): Promise<SeoAnalysis>;
  getSeoAnalyses(limit?: number): Promise<SeoAnalysis[]>;
  getSeoAnalysisByUrl(url: string): Promise<SeoAnalysis | undefined>;
}

export class DbStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username)).limit(1);
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(users).values(insertUser).returning();
    return result[0];
  }

  async createSeoAnalysis(insertAnalysis: InsertSeoAnalysis): Promise<SeoAnalysis> {
    const result = await db.insert(seoAnalyses).values(insertAnalysis).returning();
    return result[0];
  }

  async getSeoAnalyses(limit: number = 10): Promise<SeoAnalysis[]> {
    return await db
      .select()
      .from(seoAnalyses)
      .orderBy(desc(seoAnalyses.analyzedAt))
      .limit(limit);
  }

  async getSeoAnalysisByUrl(url: string): Promise<SeoAnalysis | undefined> {
    const result = await db.select().from(seoAnalyses).where(eq(seoAnalyses.url, url)).limit(1);
    return result[0];
  }
}

export const storage = new DbStorage();
