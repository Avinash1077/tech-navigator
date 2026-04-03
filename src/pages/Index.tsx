import { useState, useEffect } from 'react';
import { UserInputs, RecommendationResult } from '@/lib/types';
import { generateRecommendations } from '@/lib/recommendation-engine';
import WizardForm from '@/components/WizardForm';
import ResultsDashboard from '@/components/ResultsDashboard';
import { Sparkles, Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';

type AppState = 'form' | 'loading' | 'results';

const Index = () => {
  const [state, setState] = useState<AppState>('form');
  const [inputs, setInputs] = useState<UserInputs | null>(null);
  const [result, setResult] = useState<RecommendationResult | null>(null);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  // Load saved result
  useEffect(() => {
    const saved = localStorage.getItem('buildsmart-result');
    if (saved) {
      try {
        const { inputs: si, result: sr } = JSON.parse(saved);
        setInputs(si); setResult(sr); setState('results');
      } catch { /* ignore */ }
    }
  }, []);

  const handleSubmit = (formInputs: UserInputs) => {
    setInputs(formInputs);
    setState('loading');
    // Simulate processing
    setTimeout(() => {
      const res = generateRecommendations(formInputs);
      setResult(res);
      localStorage.setItem('buildsmart-result', JSON.stringify({ inputs: formInputs, result: res }));
      setState('results');
    }, 2000);
  };

  const handleReset = () => {
    setState('form');
    setInputs(null);
    setResult(null);
    localStorage.removeItem('buildsmart-result');
  };

  return (
    <div className="min-h-screen bg-background transition-colors">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-lg">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg">BuildSmart</span>
            <span className="text-xs text-muted-foreground hidden sm:inline">GenTech Navigator</span>
          </div>
          <Button variant="ghost" size="icon" onClick={() => setDark(d => !d)}>
            {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </Button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 sm:py-12">
        {state === 'form' && (
          <div className="space-y-8">
            <div className="text-center max-w-xl mx-auto">
              <h1 className="text-3xl sm:text-4xl font-bold gradient-text mb-3">Find Your Perfect Tech Stack</h1>
              <p className="text-muted-foreground">Answer a few questions about your project and we'll recommend the best technologies, tools, and hosting for you.</p>
            </div>
            <WizardForm onSubmit={handleSubmit} />
          </div>
        )}

        {state === 'loading' && (
          <div className="flex flex-col items-center justify-center py-32 space-y-6 animate-in fade-in duration-300">
            <div className="relative">
              <div className="w-16 h-16 rounded-full gradient-primary animate-spin" style={{ animationDuration: '2s' }} />
              <div className="absolute inset-2 rounded-full bg-background" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-primary animate-pulse" />
              </div>
            </div>
            <div className="text-center">
              <h2 className="text-xl font-semibold">Analyzing your project...</h2>
              <p className="text-muted-foreground mt-1">Generating personalized recommendations</p>
            </div>
          </div>
        )}

        {state === 'results' && inputs && result && (
          <ResultsDashboard inputs={inputs} result={result} onReset={handleReset} />
        )}
      </main>
    </div>
  );
};

export default Index;
