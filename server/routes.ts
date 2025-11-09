import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { fetchSiteHTML } from "./lib/fetchHTML";
import { analyzeSEO } from "./lib/gemini";
import { z } from "zod";

const analyzeRequestSchema = z.object({
  url: z.string().url("Please provide a valid URL"),
});

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/analyze", async (req, res) => {
    try {
      const { url } = analyzeRequestSchema.parse(req.body);

      // Fetch the website HTML
      const html = await fetchSiteHTML(url);

      // Analyze with Gemini AI
      const analysis = await analyzeSEO(html);

      // Store the analysis
      const savedAnalysis = await storage.createSeoAnalysis({
        url,
        ...analysis,
      });

      res.json(savedAnalysis);
    } catch (error: any) {
      console.error("Error in /api/analyze:", error);
      
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          error: error.errors[0].message 
        });
      }
      
      res.status(500).json({ 
        error: error.message || "Failed to analyze website" 
      });
    }
  });

  app.get("/api/analyses", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 10;
      const analyses = await storage.getSeoAnalyses(limit);
      res.json(analyses);
    } catch (error: any) {
      console.error("Error in /api/analyses:", error);
      res.status(500).json({ 
        error: "Failed to fetch analyses" 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
