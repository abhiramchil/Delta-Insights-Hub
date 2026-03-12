import { Link } from "wouter";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md bg-card border border-border rounded-2xl p-8 text-center shadow-2xl">
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-red-500/10 text-red-500 rounded-full border border-red-500/20">
            <AlertCircle className="h-10 w-10" />
          </div>
        </div>
        <h1 className="text-3xl font-display font-bold text-white mb-2">404</h1>
        <p className="text-lg text-muted-foreground mb-8">
          The quadrant you are looking for does not exist in this sector.
        </p>
        <Link href="/" className="inline-flex px-6 py-3 bg-white text-black hover:bg-slate-200 transition-colors rounded-xl font-semibold items-center gap-2">
          Return to Dashboard
        </Link>
      </div>
    </div>
  );
}
