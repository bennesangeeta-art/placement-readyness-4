import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';

interface SkillData {
  skill: string;
  score: number;
  fullMark: number;
}

const data: SkillData[] = [
  { skill: 'DSA', score: 75, fullMark: 100 },
  { skill: 'System Design', score: 60, fullMark: 100 },
  { skill: 'Communication', score: 80, fullMark: 100 },
  { skill: 'Resume', score: 85, fullMark: 100 },
  { skill: 'Aptitude', score: 70, fullMark: 100 },
];

export function SkillBreakdown() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Skill Breakdown</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
              <PolarGrid stroke="currentColor" className="text-foreground/20" />
              <PolarAngleAxis
                dataKey="skill"
                tick={{
                  fill: 'currentColor',
                  fontSize: 12,
                  fontWeight: 500,
                }}
                className="text-foreground/70"
              />
              <PolarRadiusAxis
                angle={90}
                domain={[0, 100]}
                tick={{ fill: 'currentColor', fontSize: 10 }}
                tickCount={6}
                axisLine={false}
              />
              <Radar
                name="Skills"
                dataKey="score"
                stroke="hsl(245, 58%, 51%)"
                strokeWidth={2}
                fill="hsl(245, 58%, 51%)"
                fillOpacity={0.3}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
        {/* Legend showing values */}
        <div className="mt-4 grid grid-cols-5 gap-2 text-center border-t border-foreground/10 pt-4">
          {data.map((item) => (
            <div key={item.skill} className="flex flex-col items-center">
              <span className="text-xs text-foreground/60">{item.skill}</span>
              <span className="text-lg font-bold text-primary">{item.score}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
