import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Button } from '../ui/Button';
import { Play } from 'lucide-react';

export function ContinuePractice() {
  const completed = 3;
  const total = 10;
  const progress = (completed / total) * 100;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Continue Practice</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              Dynamic Programming
            </h3>
            <p className="text-sm text-foreground/60">
              Master the art of solving complex problems by breaking them down into simpler subproblems.
            </p>
          </div>

          {/* Progress bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-foreground/60">Progress</span>
              <span className="font-medium text-foreground">
                {completed}/{total} completed
              </span>
            </div>
            <div className="w-full bg-foreground/10 rounded-full h-3">
              <div
                className="bg-primary h-3 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <Button variant="primary" className="w-full">
            <Play className="w-4 h-4 mr-2" />
            Continue
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
