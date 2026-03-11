import React from 'react';
import { Copy, RefreshCw, CheckCircle2, Hash, PlaySquare, ArrowRightLeft } from 'lucide-react';

export default function ScriptResult({ script, onRegenerate, onReset }) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    const textToCopy = `
[HOOK - 3s]
${script.hook}

[CORPS]
${script.body.map((b, i) => `${i + 1}. ${b}`).join('\n')}

[CTA]
${script.cta}

${script.hashtags.join(' ')}
    `.trim();
    
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!script) return null;

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      
      {/* Script Cards */}
      <div className="space-y-4">
        {/* Hook */}
        <div className="bg-gradient-to-br from-[#1a1a1a] to-tiktok-dark border border-tiktok-cyan/30 rounded-2xl p-5 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full bg-tiktok-cyan"></div>
          <div className="flex items-center gap-2 mb-2 text-tiktok-cyan">
             <PlaySquare className="w-4 h-4" />
             <h3 className="font-bold text-sm tracking-widest uppercase">Hook (3s)</h3>
          </div>
          <p className="text-xl font-black italic">"{script.hook}"</p>
        </div>

        {/* Body */}
        <div className="bg-tiktok-lightGray rounded-2xl p-5 space-y-4">
          <h3 className="font-bold text-sm text-gray-400 uppercase tracking-widest">Corps du script</h3>
          <ul className="space-y-3">
            {script.body.map((point, index) => (
              <li key={index} className="flex gap-3 text-gray-100">
                <span className="bg-gray-800 text-tiktok-magenta font-black w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-sm">
                  {index + 1}
                </span>
                <p className="font-medium">{point}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-br from-[#1a1a1a] to-tiktok-dark border border-tiktok-magenta/30 rounded-2xl p-5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1 h-full bg-tiktok-magenta"></div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-bold text-sm text-tiktok-magenta tracking-widest uppercase">Call to Action</h3>
            <ArrowRightLeft className="w-4 h-4 text-tiktok-magenta" />
          </div>
          <p className="font-bold text-lg">"{script.cta}"</p>
        </div>

        {/* Hashtags */}
        <div className="flex flex-wrap gap-2 pt-2">
          {script.hashtags.map((tag, i) => (
             <span key={i} className="bg-gray-900 text-gray-300 px-3 py-1 rounded-full text-xs font-medium border border-gray-800 flex items-center gap-1">
               <Hash className="w-3 h-3 text-tiktok-cyan" />
               {tag.replace('#', '')}
             </span>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-4">
        <button 
          onClick={handleCopy}
          className="flex-1 bg-white text-black font-bold py-4 rounded-xl flex justify-center items-center gap-2 hover:bg-gray-200 transition-colors"
        >
          {copied ? <CheckCircle2 className="w-5 h-5 text-green-600" /> : <Copy className="w-5 h-5" />}
          {copied ? 'Copié !' : 'Copier'}
        </button>
        
        <button 
          onClick={onRegenerate}
          className="bg-tiktok-lightGray p-4 rounded-xl hover:bg-gray-700 transition-colors"
          title="Régénérer une variante"
        >
          <RefreshCw className="w-6 h-6 text-white" />
        </button>
      </div>

      <div className="text-center">
        <button onClick={onReset} className="text-sm font-medium text-gray-500 hover:text-white underline">
          Créer un nouveau script
        </button>
      </div>
    </div>
  );
}
