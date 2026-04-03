import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { UserInputs, DOMAINS, KNOWN_TOOLS, INTEREST_TAGS } from '@/lib/types';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

const STEPS = ['Project Basics', 'Resources', 'Goals'];

const initialInputs: UserInputs = {
  domain: '', complexity: '', teamSize: '',
  knownTools: [], timeAvailability: '3-5 hrs', hardware: '', dataAvailability: '',
  learningObjective: '', interestTags: [], deployment: '',
};

interface WizardFormProps {
  onSubmit: (inputs: UserInputs) => void;
}

export default function WizardForm({ onSubmit }: WizardFormProps) {
  const [step, setStep] = useState(0);
  const [inputs, setInputs] = useState<UserInputs>(initialInputs);

  const timeLabels = ['1-2 hrs', '3-5 hrs', '6+ hrs'];
  const [timeIndex, setTimeIndex] = useState(1);

  const toggleArray = (field: 'knownTools' | 'interestTags', value: string) => {
    setInputs(prev => ({
      ...prev,
      [field]: prev[field].includes(value) ? prev[field].filter(v => v !== value) : [...prev[field], value],
    }));
  };

  const canProceed = () => {
    if (step === 0) return inputs.domain && inputs.complexity && inputs.teamSize;
    if (step === 1) return inputs.hardware && inputs.dataAvailability;
    if (step === 2) return inputs.learningObjective && inputs.deployment;
    return false;
  };

  const handleNext = () => {
    if (step < 2) setStep(step + 1);
    else onSubmit({ ...inputs, timeAvailability: timeLabels[timeIndex]! });
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Progress Bar */}
      <div className="flex items-center justify-between mb-8">
        {STEPS.map((label, i) => (
          <div key={label} className="flex items-center flex-1">
            <div className={`flex items-center justify-center w-10 h-10 rounded-full text-sm font-semibold transition-all ${
              i <= step ? 'gradient-primary text-primary-foreground shadow-lg' : 'bg-muted text-muted-foreground'
            }`}>
              {i + 1}
            </div>
            <span className={`ml-2 text-sm font-medium hidden sm:inline ${i <= step ? 'text-foreground' : 'text-muted-foreground'}`}>{label}</span>
            {i < 2 && <div className={`flex-1 h-0.5 mx-3 transition-all ${i < step ? 'gradient-primary' : 'bg-muted'}`} />}
          </div>
        ))}
      </div>

      <Card className="glass-card p-6 sm:p-8">
        {/* Step 1 */}
        {step === 0 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <h2 className="text-xl font-semibold">Project Basics</h2>

            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Domain</label>
              <Select value={inputs.domain} onValueChange={v => setInputs(p => ({ ...p, domain: v }))}>
                <SelectTrigger><SelectValue placeholder="Select domain" /></SelectTrigger>
                <SelectContent>{DOMAINS.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}</SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Complexity Preference</label>
              <div className="grid grid-cols-3 gap-3">
                {['Beginner', 'Intermediate', 'Advanced'].map(c => (
                  <button key={c} onClick={() => setInputs(p => ({ ...p, complexity: c }))}
                    className={`rounded-lg border p-3 text-sm font-medium transition-all ${
                      inputs.complexity === c ? 'border-primary bg-accent text-accent-foreground shadow-sm' : 'border-border hover:border-primary/50'
                    }`}>{c}</button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Team Size</label>
              <div className="grid grid-cols-3 gap-3">
                {[{ label: 'Solo', value: '1' }, { label: '2–4', value: '2-4' }, { label: '5+', value: '5+' }].map(t => (
                  <button key={t.value} onClick={() => setInputs(p => ({ ...p, teamSize: t.value }))}
                    className={`rounded-lg border p-3 text-sm font-medium transition-all ${
                      inputs.teamSize === t.value ? 'border-primary bg-accent text-accent-foreground shadow-sm' : 'border-border hover:border-primary/50'
                    }`}>{t.label}</button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 2 */}
        {step === 1 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <h2 className="text-xl font-semibold">Resources & Tools</h2>

            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Known Tools (select all that apply)</label>
              <div className="flex flex-wrap gap-2">
                {KNOWN_TOOLS.map(tool => (
                  <Badge key={tool} variant={inputs.knownTools.includes(tool) ? 'default' : 'outline'}
                    className="cursor-pointer transition-all hover:scale-105"
                    onClick={() => toggleArray('knownTools', tool)}>{tool}</Badge>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Time Availability per Day: <span className="font-semibold text-foreground">{timeLabels[timeIndex]}</span></label>
              <Slider value={[timeIndex]} onValueChange={v => setTimeIndex(v[0]!)} max={2} step={1} className="mt-2" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Hardware Availability</label>
              <div className="grid grid-cols-3 gap-3">
                {['Low', 'Moderate', 'Good'].map(h => (
                  <button key={h} onClick={() => setInputs(p => ({ ...p, hardware: h }))}
                    className={`rounded-lg border p-3 text-sm font-medium transition-all ${
                      inputs.hardware === h ? 'border-primary bg-accent text-accent-foreground shadow-sm' : 'border-border hover:border-primary/50'
                    }`}>{h}</button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Data Availability</label>
              <div className="grid grid-cols-2 gap-3">
                {['Yes', 'No'].map(d => (
                  <button key={d} onClick={() => setInputs(p => ({ ...p, dataAvailability: d }))}
                    className={`rounded-lg border p-3 text-sm font-medium transition-all ${
                      inputs.dataAvailability === d ? 'border-primary bg-accent text-accent-foreground shadow-sm' : 'border-border hover:border-primary/50'
                    }`}>{d}</button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 3 */}
        {step === 2 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <h2 className="text-xl font-semibold">Goals & Interests</h2>

            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Learning Objective</label>
              <div className="grid grid-cols-3 gap-3">
                {['Job-ready', 'Research paper', 'Prototype'].map(o => (
                  <button key={o} onClick={() => setInputs(p => ({ ...p, learningObjective: o }))}
                    className={`rounded-lg border p-3 text-sm font-medium transition-all ${
                      inputs.learningObjective === o ? 'border-primary bg-accent text-accent-foreground shadow-sm' : 'border-border hover:border-primary/50'
                    }`}>{o}</button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Interest Tags</label>
              <div className="flex flex-wrap gap-2">
                {INTEREST_TAGS.map(tag => (
                  <Badge key={tag} variant={inputs.interestTags.includes(tag) ? 'default' : 'outline'}
                    className="cursor-pointer transition-all hover:scale-105"
                    onClick={() => toggleArray('interestTags', tag)}>{tag}</Badge>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Deployment Requirement</label>
              <div className="grid grid-cols-3 gap-3">
                {['Local', 'Publishable', 'Production'].map(d => (
                  <button key={d} onClick={() => setInputs(p => ({ ...p, deployment: d }))}
                    className={`rounded-lg border p-3 text-sm font-medium transition-all ${
                      inputs.deployment === d ? 'border-primary bg-accent text-accent-foreground shadow-sm' : 'border-border hover:border-primary/50'
                    }`}>{d}</button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between mt-8 pt-6 border-t border-border">
          <Button variant="outline" onClick={() => setStep(s => s - 1)} disabled={step === 0}>
            <ChevronLeft className="w-4 h-4 mr-1" /> Back
          </Button>
          <Button onClick={handleNext} disabled={!canProceed()} className="gradient-primary border-0">
            {step < 2 ? <>Next <ChevronRight className="w-4 h-4 ml-1" /></> : <>Generate <Sparkles className="w-4 h-4 ml-1" /></>}
          </Button>
        </div>
      </Card>
    </div>
  );
}
