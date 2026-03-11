import React, { useState, useEffect } from 'react';
import { History } from 'lucide-react';
import Header from './components/Header';
import GeneratorForm from './components/GeneratorForm';
import ScriptResult from './components/ScriptResult';
import HistoryPanel from './components/HistoryPanel';
import { generateScript } from './services/llmService';
import { dbService } from './services/dbService';

function App() {
  const [loading, setLoading] = useState(false);
  const [script, setScript] = useState(null);
  const [lastParams, setLastParams] = useState(null);
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  // Load history from Backend API on mount
  useEffect(() => {
    const fetchHistory = async () => {
      const dbHistory = await dbService.getHistory();
      setHistory(dbHistory);
    };
    fetchHistory();
  }, []);

  const saveToHistory = async (newScript, params) => {
    // Save to real database
    const savedEntry = await dbService.saveScript(newScript, params);

    // If successful, append to React state
    if (savedEntry) {
       setHistory([savedEntry, ...history]);
    }
  };

  const handleGenerate = async (formData) => {
    // If regenerating, use lastParams, else use new formData
    const params = Object.keys(formData).length > 0 ? formData : lastParams;
    if (!params) return;

    setLastParams(params);
    setLoading(true);
    
    // Call the LLM service (mocked or real based on API key)
    const result = await generateScript(params);
    
    setScript(result);
    await saveToHistory(result, params);
    setLoading(false);
  };

  const resetForm = () => {
    setScript(null);
    setLastParams(null);
  };

  const loadFromHistory = (historyScript) => {
    setScript(historyScript);
    setShowHistory(false);
  };

  return (
    <div className="min-h-screen bg-tiktok-dark text-white flex justify-center">
      {/* iOS App Container Constraint */}
      <div className="w-full max-w-md bg-tiktok-dark border-x border-tiktok-lightGray min-h-screen relative flex flex-col shadow-2xl overflow-hidden">
        
        {/* Top Header with History Button */}
        <div className="absolute top-6 right-6 z-10">
          <button 
            onClick={() => setShowHistory(true)}
            className="p-2 rounded-full bg-tiktok-lightGray hover:bg-gray-800 transition-colors"
          >
            <History className="w-5 h-5 text- TikTok-cyan" />
          </button>
        </div>

        <Header />
        
        <main className="flex-1 px-4 pb-20 overflow-y-auto">
          {!script ? (
            <GeneratorForm onSubmit={handleGenerate} isLoading={loading} />
          ) : (
            <ScriptResult 
              script={script} 
              onRegenerate={() => handleGenerate({})} 
              onReset={resetForm} 
            />
          )}
        </main>

        {showHistory && (
          <HistoryPanel 
            history={history} 
            onClose={() => setShowHistory(false)} 
            onSelect={loadFromHistory}
          />
        )}

      </div>
    </div>
  );
}

export default App;
