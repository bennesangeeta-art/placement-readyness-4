import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { getHistory, deleteEntry, type HistoryEntry } from '../lib/storage';
import { getReadinessColor } from '../lib/readinessScore';
import { Briefcase, Calendar, Trash2, ExternalLink, Clock } from 'lucide-react';

export function History() {
  const navigate = useNavigate();
  const [entries, setEntries] = useState<HistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const history = getHistory();
    setEntries(history);
    setLoading(false);
  }, []);

  const handleDelete = (id: string) => {
    deleteEntry(id);
    setEntries(getHistory());
  };

  const handleView = (id: string) => {
    navigate(`/app/results?id=${id}`);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (entries.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold text-foreground mb-2">Analysis History</h2>
          <p className="text-foreground/60">View your past JD analyses and preparation plans.</p>
        </div>

        <Card className="text-center py-12">
          <CardContent>
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">No History Yet</h3>
            <p className="text-foreground/60 mb-6 max-w-md mx-auto">
              You haven't analyzed any job descriptions yet. Start by analyzing a JD to see your history here.
            </p>
            <Button variant="primary" onClick={() => navigate('/app/analyze')}>
              Analyze Your First JD
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-foreground mb-2">Analysis History</h2>
          <p className="text-foreground/60">
            {entries.length} {entries.length === 1 ? 'analysis' : 'analyses'} saved
          </p>
        </div>
        <Button variant="primary" onClick={() => navigate('/app/analyze')}>
          Analyze New JD
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {entries.map((entry) => (
          <Card key={entry.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-foreground text-lg">
                    {entry.company || 'Unknown Company'}
                  </h3>
                  <p className="text-sm text-foreground/60 flex items-center gap-1 mt-1">
                    <Briefcase className="w-3.5 h-3.5" />
                    {entry.role || 'Unknown Role'}
                  </p>
                </div>
                <div className={`text-2xl font-bold ${getReadinessColor(entry.readinessScore)}`}>
                  {entry.readinessScore}
                </div>
              </div>

              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs text-foreground/50 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {new Date(entry.createdAt).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
              </div>

              <div className="flex flex-wrap gap-1 mb-4">
                {entry.extractedSkills.allSkills.slice(0, 5).map((skill) => (
                  <Badge key={skill} variant="default" className="text-xs">
                    {skill}
                  </Badge>
                ))}
                {entry.extractedSkills.allSkills.length > 5 && (
                  <Badge variant="secondary" className="text-xs">
                    +{entry.extractedSkills.allSkills.length - 5} more
                  </Badge>
                )}
              </div>

              <div className="flex gap-2">
                <Button
                  variant="primary"
                  size="sm"
                  className="flex-1"
                  onClick={() => handleView(entry.id)}
                >
                  <ExternalLink className="w-4 h-4 mr-1" />
                  View
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => handleDelete(entry.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
