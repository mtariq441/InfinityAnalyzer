import { Sparkles } from "lucide-react";

export default function Loader() {
  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="text-center space-y-4">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto" />
          <Sparkles className="w-6 h-6 text-primary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        </div>
        <div className="space-y-1">
          <p className="text-lg font-semibold">Analyzing website...</p>
          <p className="text-sm text-muted-foreground">AI is reviewing your SEO</p>
        </div>
      </div>
    </div>
  );
}
