import { type User, type InsertUser, type SeoAnalysis, type InsertSeoAnalysis } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // SEO Analysis methods
  createSeoAnalysis(analysis: InsertSeoAnalysis): Promise<SeoAnalysis>;
  getSeoAnalyses(limit?: number): Promise<SeoAnalysis[]>;
  getSeoAnalysisByUrl(url: string): Promise<SeoAnalysis | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private seoAnalyses: Map<string, SeoAnalysis>;

  constructor() {
    this.users = new Map();
    this.seoAnalyses = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createSeoAnalysis(insertAnalysis: InsertSeoAnalysis): Promise<SeoAnalysis> {
    const id = randomUUID();
    const analysis: SeoAnalysis = {
      ...insertAnalysis,
      id,
      analyzedAt: new Date(),
    };
    this.seoAnalyses.set(id, analysis);
    return analysis;
  }

  async getSeoAnalyses(limit: number = 10): Promise<SeoAnalysis[]> {
    const analyses = Array.from(this.seoAnalyses.values())
      .sort((a, b) => b.analyzedAt.getTime() - a.analyzedAt.getTime())
      .slice(0, limit);
    return analyses;
  }

  async getSeoAnalysisByUrl(url: string): Promise<SeoAnalysis | undefined> {
    return Array.from(this.seoAnalyses.values()).find(
      (analysis) => analysis.url === url,
    );
  }
}

export const storage = new MemStorage();
