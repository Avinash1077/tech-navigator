import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { UserInputs, RecommendationResult } from '@/lib/types';
import { ArrowLeft, Download, AlertTriangle, Lightbulb, Layers, Rocket, FileText, FileType } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Document, Packer, Paragraph, TextRun, HeadingLevel } from 'docx';
import { saveAs } from 'file-saver';

interface Props {
  inputs: UserInputs;
  result: RecommendationResult;
  onReset: () => void;
}

export default function ResultsDashboard({ inputs, result, onReset }: Props) {
  const handleDownloadPDF = () => {
    const content = buildPDFContent(inputs, result);
    const blob = new Blob([content], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const w = window.open(url);
    setTimeout(() => { w?.print(); URL.revokeObjectURL(url); }, 500);
  };

  const handleDownloadWord = async () => {
    const doc = new Document({
      sections: [{
        children: [
          new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun({ text: 'BuildSmart: Tech Stack Report', bold: true })] }),
          new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun('Input Summary')] }),
          new Paragraph({ children: [new TextRun(`Domain: ${inputs.domain} | Complexity: ${inputs.complexity} | Team: ${inputs.teamSize}`)] }),
          new Paragraph({ children: [new TextRun(`Tools: ${inputs.knownTools.join(', ') || 'None'} | Time: ${inputs.timeAvailability}`)] }),
          new Paragraph({ children: [new TextRun(`Goal: ${inputs.learningObjective} | Deploy: ${inputs.deployment}`)] }),
          new Paragraph({ children: [] }),
          new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun('Recommended Tech Stack')] }),
          ...result.techStack.flatMap(t => [
            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(`${t.icon} ${t.category}`)] }),
            new Paragraph({ children: [new TextRun({ text: `Technologies: ${t.technologies.join(', ')}`, bold: true })] }),
            new Paragraph({ children: [new TextRun(t.explanation)] }),
            new Paragraph({ children: [] }),
          ]),
          new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun('Project Ideas')] }),
          ...result.projectIdeas.flatMap(p => [
            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(p.title)] }),
            new Paragraph({ children: [new TextRun(p.description)] }),
            new Paragraph({ children: [new TextRun({ text: `Stack: ${p.suggestedStack.join(', ')}`, italics: true })] }),
            new Paragraph({ children: [] }),
          ]),
          ...(result.warnings.length > 0 ? [
            new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun('Warnings')] }),
            ...result.warnings.flatMap(w => [
              new Paragraph({ children: [new TextRun({ text: w.title, bold: true })] }),
              new Paragraph({ children: [new TextRun(w.description)] }),
              new Paragraph({ children: [] }),
            ]),
          ] : []),
          ...(result.tips.length > 0 ? [
            new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun('Tips')] }),
            ...result.tips.flatMap(t => [
              new Paragraph({ children: [new TextRun({ text: t.title, bold: true })] }),
              new Paragraph({ children: [new TextRun(t.description)] }),
              new Paragraph({ children: [] }),
            ]),
          ] : []),
        ]
      }]
    });
    const blob = await Packer.toBlob(doc);
    saveAs(blob, 'BuildSmart-Report.docx');
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold gradient-text">Your Tech Stack Report</h1>
          <p className="text-muted-foreground mt-1">Personalized recommendations for your project</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={onReset}><ArrowLeft className="w-4 h-4 mr-1" /> New Report</Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button className="gradient-primary border-0"><Download className="w-4 h-4 mr-1" /> Export</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={handleDownloadPDF}>
                <FileText className="w-4 h-4 mr-2" /> Export as PDF
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleDownloadWord}>
                <FileType className="w-4 h-4 mr-2" /> Export as Word
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Input Summary */}
      <Card className="glass-card p-6">
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2"><Layers className="w-5 h-5 text-primary" /> Input Summary</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {[
            ['Domain', inputs.domain], ['Complexity', inputs.complexity], ['Team Size', inputs.teamSize],
            ['Time/Day', inputs.timeAvailability], ['Hardware', inputs.hardware], ['Data', inputs.dataAvailability],
            ['Objective', inputs.learningObjective], ['Deployment', inputs.deployment],
          ].map(([label, value]) => (
            <div key={label} className="space-y-1">
              <p className="text-xs text-muted-foreground">{label}</p>
              <p className="text-sm font-medium">{value}</p>
            </div>
          ))}
        </div>
        {inputs.knownTools.length > 0 && (
          <div className="mt-4 space-y-1">
            <p className="text-xs text-muted-foreground">Known Tools</p>
            <div className="flex flex-wrap gap-1">{inputs.knownTools.map(t => <Badge key={t} variant="secondary" className="text-xs">{t}</Badge>)}</div>
          </div>
        )}
        {inputs.interestTags.length > 0 && (
          <div className="mt-3 space-y-1">
            <p className="text-xs text-muted-foreground">Interests</p>
            <div className="flex flex-wrap gap-1">{inputs.interestTags.map(t => <Badge key={t} variant="outline" className="text-xs">{t}</Badge>)}</div>
          </div>
        )}
      </Card>

      {/* Tech Stack */}
      <div>
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2"><Rocket className="w-5 h-5 text-primary" /> Recommended Tech Stack</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {result.techStack.map(tech => (
            <Card key={tech.category} className="glass-card p-5 hover:shadow-xl transition-shadow">
              <div className="text-2xl mb-2 text-primary">{tech.icon}</div>
              <h3 className="font-semibold text-sm text-muted-foreground">{tech.category}</h3>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {tech.technologies.map(t => <Badge key={t} className="gradient-primary border-0 text-xs">{t}</Badge>)}
              </div>
              <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{tech.explanation}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Project Ideas */}
      <div>
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2"><Lightbulb className="w-5 h-5 text-primary" /> Project Ideas</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {result.projectIdeas.map((idea, i) => (
            <Card key={i} className="glass-card p-5 hover:shadow-xl transition-shadow">
              <h3 className="font-semibold">{idea.title}</h3>
              <div className="flex flex-wrap gap-1 mt-2">{idea.tags.map(t => <Badge key={t} variant="outline" className="text-xs">{t}</Badge>)}</div>
              <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{idea.description}</p>
              <div className="mt-3 pt-3 border-t border-border">
                <p className="text-xs text-muted-foreground mb-1">Suggested Stack</p>
                <div className="flex flex-wrap gap-1">{idea.suggestedStack.map(s => <Badge key={s} variant="secondary" className="text-xs">{s}</Badge>)}</div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Warnings */}
      {result.warnings.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2"><AlertTriangle className="w-5 h-5 text-destructive" /> Warnings</h2>
          <div className="space-y-3">
            {result.warnings.map((w, i) => (
              <Card key={i} className={`p-4 border-l-4 ${
                w.severity === 'high' ? 'border-l-destructive bg-destructive/5' :
                w.severity === 'medium' ? 'border-l-yellow-500 bg-yellow-500/5' :
                'border-l-primary bg-primary/5'
              }`}>
                <h3 className="font-semibold text-sm">{w.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{w.description}</p>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Tips */}
      {result.tips.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">💡 Personalized Tips</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {result.tips.map((tip, i) => (
              <Card key={i} className="glass-card p-5">
                <h3 className="font-semibold text-sm">{tip.title}</h3>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{tip.description}</p>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function buildPDFContent(inputs: UserInputs, result: RecommendationResult): string {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><title>BuildSmart Report</title>
<style>body{font-family:system-ui,sans-serif;padding:40px;color:#1a1a2e;max-width:800px;margin:0 auto}
h1{color:#3b5bdb;border-bottom:2px solid #3b5bdb;padding-bottom:8px}h2{color:#5b4bc4;margin-top:24px}
.card{border:1px solid #e0e0e0;border-radius:8px;padding:16px;margin:8px 0}
.badge{display:inline-block;background:#eef;color:#3b5bdb;padding:2px 8px;border-radius:12px;font-size:12px;margin:2px}
.warn{border-left:4px solid #e74c3c;padding-left:12px;margin:8px 0}</style></head><body>
<h1>🛠 BuildSmart: Tech Stack Report</h1>
<h2>Input Summary</h2><div class="card">
<p><strong>Domain:</strong> ${inputs.domain} | <strong>Complexity:</strong> ${inputs.complexity} | <strong>Team:</strong> ${inputs.teamSize}</p>
<p><strong>Tools:</strong> ${inputs.knownTools.join(', ') || 'None'} | <strong>Time:</strong> ${inputs.timeAvailability}</p>
<p><strong>Goal:</strong> ${inputs.learningObjective} | <strong>Deploy:</strong> ${inputs.deployment}</p></div>
<h2>Recommended Tech Stack</h2>${result.techStack.map(t => `<div class="card"><strong>${t.icon} ${t.category}</strong><br/>
${t.technologies.map(x => `<span class="badge">${x}</span>`).join(' ')}<br/><small>${t.explanation}</small></div>`).join('')}
<h2>Project Ideas</h2>${result.projectIdeas.map(p => `<div class="card"><strong>${p.title}</strong><br/><small>${p.description}</small><br/>
Stack: ${p.suggestedStack.map(s => `<span class="badge">${s}</span>`).join(' ')}</div>`).join('')}
${result.warnings.length ? `<h2>⚠️ Warnings</h2>${result.warnings.map(w => `<div class="warn"><strong>${w.title}</strong><br/><small>${w.description}</small></div>`).join('')}` : ''}
${result.tips.length ? `<h2>💡 Tips</h2>${result.tips.map(t => `<div class="card"><strong>${t.title}</strong><br/><small>${t.description}</small></div>`).join('')}` : ''}
</body></html>`;
}
