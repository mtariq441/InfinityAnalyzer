import express, { type Request, Response, NextFunction } from "express";
import path from "path";
import fs from "fs";
import { storage } from "../server/storage";
import { fetchSiteHTML } from "../server/lib/fetchHTML";
import { analyzeSEO } from "../server/lib/gemini";
import { z } from "zod";

const app = express();

declare module 'http' {
  interface IncomingMessage {
    rawBody: unknown
  }
}

app.use(express.json({
  verify: (req, _res, buf) => {
    req.rawBody = buf;
  }
}));
app.use(express.urlencoded({ extended: false }));

app.use((req, res, next) => {
  const start = Date.now();
  const reqPath = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (reqPath.startsWith("/api")) {
      let logLine = `${req.method} ${reqPath} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      console.log(logLine);
    }
  });

  next();
});

const analyzeRequestSchema = z.object({
  url: z.string().url("Please provide a valid URL"),
});

app.post("/api/analyze", async (req, res) => {
  try {
    const { url } = analyzeRequestSchema.parse(req.body);

    const html = await fetchSiteHTML(url);
    const analysis = await analyzeSEO(html);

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

app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  const status = err.status || err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  res.status(status).json({ message });
  console.error(err);
});

const distPath = path.resolve(process.cwd(), "dist/public");

if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));

  app.use("*", (_req, res) => {
    res.sendFile(path.resolve(distPath, "index.html"));
  });
}

export default app;
