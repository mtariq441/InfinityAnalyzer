import { useState } from "react";
import SEOForm from "@/components/SEOForm";
import SEOReport from "@/components/SEOReport";
import Loader from "@/components/Loader";
import Footer from "@/components/Footer";

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);

  const handleAnalyze = async (url: string) => {
    setIsLoading(true);
    
    // TODO: remove mock functionality - replace with actual API call
    setTimeout(() => {
      const mockResult = {
        url,
        score: Math.floor(Math.random() * 40) + 60,
        titleReview: "Title tag is well-optimized with good length. Consider adding your brand name for better recognition.",
        descriptionReview: "Meta description is compelling and includes relevant keywords. Good length at 152 characters.",
        headings: {
          h1: 1,
          h2: Math.floor(Math.random() * 5) + 3,
          h3: Math.floor(Math.random() * 10) + 8,
        },
        altTextIssues: `Found ${Math.floor(Math.random() * 10) + 2} images without ALT text. Adding descriptive ALT text improves accessibility and SEO.`,
        linkSummary: `Good balance with ${Math.floor(Math.random() * 20) + 15} internal links and ${Math.floor(Math.random() * 10) + 3} external links. All links are functional.`,
        suggestions: [
          "Add ALT text to all images to improve accessibility and SEO rankings",
          "Optimize page load speed by compressing images and minifying CSS/JS files",
          "Include more internal links to improve site navigation and page authority",
          "Update meta description to include primary target keywords naturally",
          "Add structured data markup (Schema.org) to enhance search results"
        ],
        keywords: [
          "web development",
          "SEO optimization",
          "digital marketing",
          "content strategy",
          "user experience"
        ],
        summary: "Your website shows strong SEO fundamentals with good meta tag implementation and heading structure. Primary improvement areas include image optimization and page speed enhancement. Focus on these quick wins to boost your ranking potential."
      };
      
      setAnalysisResult(mockResult);
      setIsLoading(false);
    }, 2500);
  };

  const handleAnalyzeNew = () => {
    setAnalysisResult(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {isLoading && <Loader />}
      
      <main className="flex-1 py-12 md:py-16 px-4">
        {!analysisResult ? (
          <SEOForm onAnalyze={handleAnalyze} isLoading={isLoading} />
        ) : (
          <SEOReport {...analysisResult} onAnalyzeNew={handleAnalyzeNew} />
        )}
      </main>

      <Footer />
    </div>
  );
}
