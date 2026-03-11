import React, { useState } from 'react';
import { Settings2, Clock, Users, MessageSquareQuote, Zap } from 'lucide-react';

export default function GeneratorForm({ onSubmit, isLoading }) {
  const [topic, setTopic] = useState('');
  const [tone, setTone] = useState('provocateur');
  const [duration, setDuration] = useState('30s');
  const [audience, setAudience] = useState('Gen Z');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!topic.trim()) return;
    onSubmit({ topic, tone, duration, audience });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 animate-in fade-in zoom-in duration-300">
      
      {/* Theme Input */}
      <div className="space-y-2">
        <label className="text-sm font-semibold text-gray-300 flex items-center gap-2">
          <MessageSquareQuote className="w-4 h-4 text-tiktok-cyan" />
          Sujet de la vidéo
        </label>
        <textarea 
          required
          rows={3}
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Ex: Pourquoi l'IA remplace les développeurs juniors..."
          className="w-full bg-tiktok-lightGray border-none rounded-xl p-4 text-white placeholder-gray-500 focus:ring-2 focus:ring-tiktok-cyan outline-none resize-none"
        />
      </div>

      {/* Options Grid */}
      <div className="grid grid-cols-2 gap-4">
        {/* Tone */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-300 flex items-center gap-2">
            <Settings2 className="w-4 h-4 text-tiktok-magenta" />
            Ton
          </label>
          <select 
            value={tone}
            onChange={(e) => setTone(e.target.value)}
            className="w-full bg-tiktok-lightGray border-none rounded-xl p-3 text-white focus:ring-2 focus:ring-tiktok-magenta outline-none appearance-none"
          >
            <option value="provocateur">Provocateur 🔥</option>
            <option value="humoristique">Humoristique 😂</option>
            <option value="educatif">Éducatif 📚</option>
            <option value="professionnel">Pro 💼</option>
          </select>
        </div>

        {/* Audience */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-300 flex items-center gap-2">
            <Users className="w-4 h-4 text-tiktok-cyan" />
            Cible
          </label>
          <select 
            value={audience}
            onChange={(e) => setAudience(e.target.value)}
            className="w-full bg-tiktok-lightGray border-none rounded-xl p-3 text-white focus:ring-2 focus:ring-tiktok-cyan outline-none appearance-none"
          >
            <option value="Gen Z">Gen Z (15-25)</option>
            <option value="millennials">Millennials (26-40)</option>
            <option value="professionnels">Professionnels</option>
          </select>
        </div>
      </div>

      {/* Duration */}
      <div className="space-y-2">
        <label className="text-sm font-semibold text-gray-300 flex items-center gap-2">
          <Clock className="w-4 h-4 text-tiktok-magenta" />
          Durée estimée
        </label>
        <div className="flex rounded-xl bg-tiktok-lightGray p-1">
          {['30s', '45s', '60s'].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDuration(d)}
              className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${duration === d ? 'bg-tiktok-dark text-white shadow' : 'text-gray-400 hover:text-white'}`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Submit */}
      <div className="pt-4">
        <button 
          disabled={isLoading || !topic.trim()}
          type="submit"
          className="w-full py-4 rounded-xl font-bold text-lg text-white bg-gradient-to-r from-tiktok-cyan to-tiktok-magenta hover:opacity-90 transition-all flex justify-center items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed glow-cyan"
        >
          {isLoading ? (
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
          ) : (
            <>
              Générer mon script <Zap className="w-5 h-5 fill-white" />
            </>
          )}
        </button>
      </div>

    </form>
  );
}
