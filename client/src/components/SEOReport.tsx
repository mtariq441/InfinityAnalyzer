import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  CheckCircle2, 
  AlertCircle, 
  XCircle,
  FileText,
  Heading,
  Image,
  Link2,
  Lightbulb,
  Hash,
  TrendingUp,
  ExternalLink
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface SEOReportProps {
  url: string;
  score: number;
  titleReview: string;
  descriptionReview: string;
  headings: {
    h1: number;
    h2: number;
    h3: number;
  };
  altTextIssues: string;
  linkSummary: string;
  suggestions: string[];
  keywords: string[];
  summary: string;
  onAnalyzeNew: () => void;
}

export default function SEOReport({
  url,
  score,
  titleReview,
  descriptionReview,
  headings,
  altTextIssues,
  linkSummary,
  suggestions,
  keywords,
  summary,
  onAnalyzeNew
}: SEOReportProps) {
  const getScoreColor = (score: number) => {
    if (score >= 70) return "text-green-500";
    if (score >= 40) return "text-yellow-500";
    return "text-red-500";
  };

  const getScoreLabel = (score: number) => {
    if (score >= 85) return { label: "Excellent", variant: "default" as const, icon: CheckCircle2 };
    if (score >= 70) return { label: "Good", variant: "secondary" as const, icon: CheckCircle2 };
    if (score >= 40) return { label: "Needs Work", variant: "secondary" as const, icon: AlertCircle };
    return { label: "Poor", variant: "destructive" as const, icon: XCircle };
  };

  const scoreInfo = getScoreLabel(score);
  const ScoreIcon = scoreInfo.icon;

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold font-serif">SEO Analysis Results</h2>
          <p className="text-sm text-muted-foreground flex items-center gap-2">
            <ExternalLink className="w-4 h-4" />
            {url}
          </p>
        </div>
        <Button onClick={onAnalyzeNew} variant="outline" data-testid="button-analyze-new">
          Analyze Another Site
        </Button>
      </div>

      <Card className="border-primary/20">
        <CardContent className="p-8">
          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            <div className="relative">
              <svg className="w-40 h-40 transform -rotate-90">
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                  className="text-muted/20"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="none"
                  className={getScoreColor(score)}
                  strokeDasharray={`${(score / 100) * 440} 440`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className={`text-6xl font-bold font-serif ${getScoreColor(score)}`} data-testid="text-score">
                    {score}
                  </div>
                  <div className="text-sm text-muted-foreground">/ 100</div>
                </div>
              </div>
            </div>
            <div className="text-center md:text-left space-y-2">
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <ScoreIcon className="w-6 h-6" />
                <Badge variant={scoreInfo.variant} className="text-base px-4 py-1">
                  {scoreInfo.label}
                </Badge>
              </div>
              <h3 className="text-xl font-semibold">SEO Health Score</h3>
              <p className="text-muted-foreground max-w-md">
                Based on comprehensive analysis of your website's SEO best practices
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-1 space-y-0 pb-2">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              Title Tag
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground" data-testid="text-title-review">{titleReview}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-1 space-y-0 pb-2">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              Meta Description
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground" data-testid="text-description-review">{descriptionReview}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-1 space-y-0 pb-2">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <Heading className="w-5 h-5 text-primary" />
              Heading Structure
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">H1 Tags</span>
                <Badge variant="secondary" data-testid="badge-h1-count">{headings.h1}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">H2 Tags</span>
                <Badge variant="secondary" data-testid="badge-h2-count">{headings.h2}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">H3 Tags</span>
                <Badge variant="secondary" data-testid="badge-h3-count">{headings.h3}</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-1 space-y-0 pb-2">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <Image className="w-5 h-5 text-primary" />
              Image ALT Text
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground" data-testid="text-alt-issues">{altTextIssues}</p>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between gap-1 space-y-0 pb-2">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <Link2 className="w-5 h-5 text-primary" />
              Link Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground" data-testid="text-link-summary">{linkSummary}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-primary" />
            Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {suggestions.map((suggestion, index) => (
              <div key={index} className="flex gap-3" data-testid={`suggestion-${index}`}>
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-semibold">
                  {index + 1}
                </div>
                <p className="text-sm flex-1 pt-0.5">{suggestion}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Hash className="w-5 h-5 text-primary" />
            Suggested Keywords
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {keywords.map((keyword, index) => (
              <Badge key={index} variant="secondary" className="text-sm" data-testid={`keyword-${index}`}>
                #{keyword}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-primary/5 border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-relaxed" data-testid="text-summary">{summary}</p>
          <div className="mt-4 pt-4 border-t border-border">
            <p className="text-xs text-muted-foreground flex items-center gap-2">
              <Lightbulb className="w-3 h-3" />
              Generated by Gemini AI
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
