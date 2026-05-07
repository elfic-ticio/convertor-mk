import Converter from '@/components/Converter';
import { FileText, Shield, Zap, Users } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-[calc(100vh-4rem)]">
      <div className="text-center mb-12">
        <h1 className="text-5xl md:text-6xl font-bold mb-4">
          <span className="gradient-text">Office to Markdown</span>
        </h1>
        <p className="text-xl text-white/60 max-w-2xl mx-auto">
          Convert your documents and code files to Markdown instantly and privately.
          PDF, Word, Excel, PowerPoint, CSV, HTML, JSON, and 30+ more formats. 100% client-side.
        </p>
      </div>

      <Converter />

      <div className="mt-20 grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <div className="glass rounded-xl p-6 hover:scale-105 transition-transform">
          <div className="p-3 rounded-lg bg-primary/20 w-fit mb-4">
            <Zap className="w-6 h-6 text-primary" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">Lightning Fast</h3>
          <p className="text-sm text-white/50">
            Convert documents in seconds with our optimized processing pipeline.
          </p>
        </div>

        <div className="glass rounded-xl p-6 hover:scale-105 transition-transform">
          <div className="p-3 rounded-lg bg-purple-500/20 w-fit mb-4">
            <Shield className="w-6 h-6 text-purple-400" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">100% Private</h3>
          <p className="text-sm text-white/50">
            Your files never leave your browser. No server storage, complete privacy.
          </p>
        </div>

        <div className="glass rounded-xl p-6 hover:scale-105 transition-transform">
          <div className="p-3 rounded-lg bg-pink-500/20 w-fit mb-4">
            <Users className="w-6 h-6 text-pink-400" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">Free to Use</h3>
          <p className="text-sm text-white/50">
            No registration required. Start converting immediately, no strings attached.
          </p>
        </div>
      </div>

      <div className="mt-16 text-center space-y-1">
        <p className="text-white/40 text-sm">
          Supports: PDF • Word (.docx) • Excel (.xlsx) • PowerPoint (.pptx) • CSV
        </p>
        <p className="text-white/30 text-xs">
          Also: TXT • Markdown • HTML • JSON • XML • YAML • Code (.py .js .ts .java .go .rs .cpp .cs .php .rb .swift .kt .sql .sh…)
        </p>
      </div>
    </div>
  );
}