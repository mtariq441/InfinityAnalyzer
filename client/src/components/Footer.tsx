import { Zap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <p className="text-center text-sm text-muted-foreground flex items-center justify-center gap-2">
          <Zap className="w-4 h-4 text-primary" />
          <span>Powered by Infinity | Built by Muhammad Tariq</span>
        </p>
      </div>
    </footer>
  );
}
