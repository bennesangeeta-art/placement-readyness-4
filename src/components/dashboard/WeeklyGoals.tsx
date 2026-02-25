import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { cn } from '../../lib/utils';

interface DayActivity {
  day: string;
  active: boolean;
}

const days: DayActivity[] = [
  { day: 'Mon', active: true },
  { day: 'Tue', active: true },
  { day: 'Wed', active: true },
  { day: 'Thu', active: false },
  { day: 'Fri', active: true },
  { day: 'Sat', active: false },
  { day: 'Sun', active: false },
];

export function WeeklyGoals() {
  const solved = 12;
  const target = 20;
  const progress = (solved / target) * 100;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Weekly Goals</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Problems Solved */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-foreground/60">Problems Solved</span>
              <span className="font-medium text-foreground">
                {solved}/{target} this week
              </span>
            </div>
            <div className="w-full bg-foreground/10 rounded-full h-3">
              <div
                className="bg-primary h-3 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Day circles */}
          <div className="flex justify-between items-center">
            {days.map((day, index) => (
              <div key={index} className="flex flex-col items-center gap-2">
                <div
                  className={cn(
                    'w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-200',
                    day.active
                      ? 'bg-primary text-white shadow-lg shadow-primary/30'
                      : 'bg-foreground/10 text-foreground/40'
                  )}
                >
                  {day.day.charAt(0)}
                </div>
                <span className="text-xs text-foreground/50">{day.day}</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
