import React from 'react';
import { History, X } from 'lucide-react';

export default function HistoryPanel({ history, onClose, onSelect }) {
  return (
    <div className="absolute inset-0 bg-tiktok-dark/95 backdrop-blur-md z-50 flex flex-col animate-in slide-in-from-bottom-4 duration-300">
      <div className="flex justify-between items-center p-6 border-b border-tiktok-lightGray">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <History className="text-tiktok-cyan w-5 h-5" /> 
          Historique
        </h2>
        <button onClick={onClose} className="p-2 hover:bg-gray-800 rounded-full transition-colors">
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {history.length === 0 ? (
          <p className="text-center text-gray-500 mt-10">Aucun script généré pour le moment.</p>
        ) : (
          history.map((item, index) => (
            <div 
              key={index} 
              onClick={() => onSelect(item.script)}
              className="bg-tiktok-lightGray p-4 rounded-xl cursor-pointer hover:bg-gray-800 transition-colors border border-transparent hover:border-tiktok-magenta/30"
            >
              <div className="flex justify-between text-xs text-gray-500 mb-2">
                <span className="font-bold text-tiktok-cyan">{item.params.topic}</span>
                <span>{item.date}</span>
              </div>
              <p className="text-sm font-bold text-gray-200 line-clamp-2 italic">
                "{item.script.hook}"
              </p>
              <div className="flex gap-2 mt-3">
                <span className="text-[10px] bg-gray-900 px-2 py-1 rounded text-tiktok-magenta uppercase tracking-wider">{item.params.tone}</span>
                <span className="text-[10px] bg-gray-900 px-2 py-1 rounded text-gray-400">{item.params.duration}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
