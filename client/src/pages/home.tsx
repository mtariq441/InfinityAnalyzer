import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import SEOForm from "@/components/SEOForm";
import SEOReport from "@/components/SEOReport";
import Loader from "@/components/Loader";
import Footer from "@/components/Footer";
import { useToast } from "@/hooks/use-toast";
import type { SeoAnalysis } from "@shared/schema";

export default function Home() {
  const [analysisResult, setAnalysisResult] = useState<SeoAnalysis | null>(null);
  const { toast } = useToast();

  const analyzeMutation = useMutation({
    mutationFn: async (url: string) => {
      const response = await apiRequest("POST", "/api/analyze", { url });
      return await response.json() as SeoAnalysis;
    },
    onSuccess: (data) => {
      setAnalysisResult(data);
      toast({
        title: "Analysis Complete",
        description: "Your SEO report is ready!",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Analysis Failed",
        description: error.message || "Failed to analyze the website. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleAnalyze = (url: string) => {
    analyzeMutation.mutate(url);
  };

  const handleAnalyzeNew = () => {
    setAnalysisResult(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {analyzeMutation.isPending && <Loader />}
      
      <main className="flex-1 py-12 md:py-16 px-4">
        {!analysisResult ? (
          <SEOForm onAnalyze={handleAnalyze} isLoading={analyzeMutation.isPending} />
        ) : (
          <SEOReport
            url={analysisResult.url}
            score={analysisResult.score}
            titleReview={analysisResult.titleReview}
            descriptionReview={analysisResult.descriptionReview}
            headings={analysisResult.headings as { h1: number; h2: number; h3: number }}
            altTextIssues={analysisResult.altTextIssues}
            linkSummary={analysisResult.linkSummary}
            suggestions={analysisResult.suggestions}
            keywords={analysisResult.keywords}
            summary={analysisResult.summary}
            onAnalyzeNew={handleAnalyzeNew}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}
