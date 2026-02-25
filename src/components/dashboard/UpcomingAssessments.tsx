import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Calendar, Clock } from 'lucide-react';

interface Assessment {
  id: number;
  title: string;
  date: string;
  time: string;
}

const assessments: Assessment[] = [
  { id: 1, title: 'DSA Mock Test', date: 'Tomorrow', time: '10:00 AM' },
  { id: 2, title: 'System Design Review', date: 'Wed', time: '2:00 PM' },
  { id: 3, title: 'HR Interview Prep', date: 'Friday', time: '11:00 AM' },
];

export function UpcomingAssessments() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Upcoming Assessments</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {assessments.map((assessment) => (
            <div
              key={assessment.id}
              className="flex items-start gap-4 p-4 rounded-lg bg-background border border-foreground/10 hover:border-primary/30 transition-colors"
            >
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Calendar className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-foreground">{assessment.title}</h4>
                <div className="flex items-center gap-4 mt-1">
                  <span className="text-sm text-primary font-medium">
                    {assessment.date}
                  </span>
                  <span className="text-sm text-foreground/50 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {assessment.time}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
