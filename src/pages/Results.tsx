import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { getEntryById, type HistoryEntry } from '../lib/storage';
import { getReadinessLevel, getReadinessColor } from '../lib/readinessScore';
import { CircularProgress } from '../components/dashboard/CircularProgress';
import { CheckCircle, Calendar, HelpCircle, Briefcase, Building2, Clock } from 'lucide-react';

export function Results() {
  const [searchParams] = useSearchParams();
  const [entry, setEntry] = useState<HistoryEntry | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const id = searchParams.get('id');
    if (id) {
      const found = getEntryById(id);
      setEntry(found);
    }
    setLoading(false);
  }, [searchParams]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!entry) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-foreground mb-2">Analysis Not Found</h2>
        <p className="text-foreground/60">The requested analysis could not be found.</p>
      </div>
    );
  }

  const readinessLevel = getReadinessLevel(entry.readinessScore);
  const readinessColor = getReadinessColor(entry.readinessScore);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-foreground mb-2">Analysis Results</h2>
          <div className="flex items-center gap-4 text-sm text-foreground/60">
            <span className="flex items-center gap-1">
              <Building2 className="w-4 h-4" />
              {entry.company || 'Unknown Company'}
            </span>
            <span className="flex items-center gap-1">
              <Briefcase className="w-4 h-4" />
              {entry.role || 'Unknown Role'}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {new Date(entry.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>

      {/* Readiness Score */}
      <Card>
        <CardContent className="p-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <CircularProgress 
              value={entry.readinessScore} 
              max={100} 
              size={180} 
              strokeWidth={14} 
            />
            <div className="text-center md:text-left">
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Readiness Level: <span className={readinessColor}>{readinessLevel}</span>
              </h3>
              <p className="text-foreground/60 max-w-md">
                Based on the job description analysis, here's how prepared you are for this role.
                Follow the plan below to improve your readiness.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Extracted Skills */}
      <Card>
        <CardHeader>
          <CardTitle>Key Skills Extracted</CardTitle>
          <CardDescription>Skills detected from the job description</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Object.entries(entry.extractedSkills.categories).map(([category, skills]) => (
              <div key={category}>
                <h4 className="text-sm font-medium text-foreground/70 mb-2">{category}</h4>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <Badge key={skill} variant="default">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Preparation Checklist */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-primary" />
            Round-wise Preparation Checklist
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {entry.checklist.map((round, index) => (
              <div key={index} className="border-l-2 border-primary pl-4">
                <h4 className="font-semibold text-foreground mb-2">{round.round}</h4>
                <ul className="space-y-2">
                  {round.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-2 text-sm text-foreground/70">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 7-Day Plan */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" />
            7-Day Preparation Plan
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {entry.plan.map((day, index) => (
              <div 
                key={index} 
                className="p-4 rounded-lg bg-background border border-foreground/10 hover:border-primary/30 transition-colors"
              >
                <h4 className="font-semibold text-foreground mb-1">{day.day}</h4>
                <p className="text-xs text-primary font-medium mb-2">{day.focus}</p>
                <ul className="space-y-1">
                  {day.tasks.map((task, taskIndex) => (
                    <li key={taskIndex} className="text-xs text-foreground/60 flex items-start gap-1">
                      <span className="w-1 h-1 bg-foreground/40 rounded-full mt-1 flex-shrink-0" />
                      {task}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Interview Questions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-primary" />
            Likely Interview Questions
          </CardTitle>
          <CardDescription>Based on the skills detected in the JD</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {entry.questions.map((question, index) => (
              <div 
                key={index}
                className="p-4 rounded-lg bg-primary-50 border border-primary-100"
              >
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0">
                    {index + 1}
                  </span>
                  <p className="text-foreground">{question}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
