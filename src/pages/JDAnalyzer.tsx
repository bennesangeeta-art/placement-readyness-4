import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { analyzeJD } from '../lib/analysisEngine';
import { calculateReadinessScore } from '../lib/readinessScore';
import { saveAnalysis } from '../lib/storage';
import { FileText, Building2, Briefcase, Sparkles } from 'lucide-react';

export function JDAnalyzer() {
  const navigate = useNavigate();
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [jdText, setJdText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = () => {
    if (!jdText.trim()) return;

    setIsAnalyzing(true);

    // Perform analysis
    const analysis = analyzeJD(jdText, company, role);
    const readinessScore = calculateReadinessScore({ jdText, company, role });

    // Save to history
    const entry = saveAnalysis({
      company,
      role,
      jdText,
      extractedSkills: analysis.extractedSkills,
      plan: analysis.plan,
      checklist: analysis.checklist,
      questions: analysis.questions,
      readinessScore,
    });

    // Navigate to results
    navigate(`/app/results?id=${entry.id}`);
  };

  const isValid = jdText.trim().length > 0;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">JD Analyzer</h2>
        <p className="text-foreground/60">
          Paste a job description to get personalized preparation insights.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            Analyze Job Description
          </CardTitle>
          <CardDescription>
            Fill in the details below and paste the job description to generate your preparation plan.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Company and Role */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground flex items-center gap-2">
                <Building2 className="w-4 h-4 text-foreground/50" />
                Company Name
              </label>
              <Input
                placeholder="e.g., Google, Microsoft, Amazon"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-foreground/50" />
                Role / Position
              </label>
              <Input
                placeholder="e.g., Software Engineer, Full Stack Developer"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              />
            </div>
          </div>

          {/* JD Text */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground flex items-center gap-2">
              <FileText className="w-4 h-4 text-foreground/50" />
              Job Description
            </label>
            <textarea
              placeholder="Paste the complete job description here..."
              value={jdText}
              onChange={(e) => setJdText(e.target.value)}
              className="w-full min-h-[300px] px-4 py-3 rounded-lg border border-foreground/20 bg-transparent text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 resize-y"
            />
            <p className="text-xs text-foreground/50">
              {jdText.length} characters • Paste the full JD for best results
            </p>
          </div>

          {/* Analyze Button */}
          <Button
            variant="primary"
            size="lg"
            className="w-full"
            disabled={!isValid || isAnalyzing}
            onClick={handleAnalyze}
          >
            {isAnalyzing ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 mr-2" />
                Analyze JD
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Sample JD */}
      <Card className="bg-primary-50 border-primary-100">
        <CardHeader>
          <CardTitle className="text-base">Sample JD for Testing</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-foreground/70 mb-3">
            Copy and paste this sample to test the analyzer:
          </p>
          <div className="bg-white p-4 rounded-lg border border-primary-200 text-sm text-foreground/80 max-h-40 overflow-y-auto">
            {`We are looking for a Software Engineer with strong skills in React, Node.js, and SQL. 

Requirements:
- 2+ years of experience with JavaScript/TypeScript
- Strong understanding of DSA and OOP principles
- Experience with REST APIs and GraphQL
- Knowledge of AWS or Azure cloud platforms
- Familiarity with Docker and CI/CD pipelines
- Good communication skills and team collaboration

Nice to have:
- Experience with MongoDB or PostgreSQL
- Knowledge of System Design
- Testing experience with Jest or Cypress`}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
