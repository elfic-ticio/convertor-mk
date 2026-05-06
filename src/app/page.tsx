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
          Convert your PDF, Word, Excel, PowerPoint and CSV files to Markdown 
          instantly and privately. 100% client-side processing.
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

      <div className="mt-16 text-center">
        <p className="text-white/40 text-sm">
          Supports: PDF (.pdf) • Word (.docx) • Excel (.xlsx, .xls) • PowerPoint (.pptx) • CSV (.csv)
        </p>
      </div>
    </div>
  );
}