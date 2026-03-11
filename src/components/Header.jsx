import React from 'react';
import { Sparkles } from 'lucide-react';

export default function Header() {
  return (
    <header className="py-6 border-b border-tiktok-lightGray mb-6">
      <div className="flex items-center justify-center gap-2">
        <Sparkles className="text-tiktok-cyan w-6 h-6" />
        <h1 className="text-2xl font-black tracking-tight text-white uppercase">
          Script<span className="text-tiktok-magenta">Gen</span> <span className="text-tiktok-cyan text-glow-cyan">Pro</span>
        </h1>
      </div>
      <p className="text-center text-gray-400 text-sm mt-2 font-medium">
        Générateur Viral TikTok
      </p>
    </header>
  );
}
