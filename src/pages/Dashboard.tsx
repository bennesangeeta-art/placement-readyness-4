import { CircularProgress } from '../components/dashboard/CircularProgress';
import { SkillBreakdown } from '../components/dashboard/SkillBreakdown';
import { ContinuePractice } from '../components/dashboard/ContinuePractice';
import { WeeklyGoals } from '../components/dashboard/WeeklyGoals';
import { UpcomingAssessments } from '../components/dashboard/UpcomingAssessments';

export function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">Dashboard</h2>
        <p className="text-foreground/60">Welcome back! Here's your progress overview.</p>
      </div>

      {/* 2-Column Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Overall Readiness - Large Circular Progress */}
        <div className="bg-white rounded-xl border border-foreground/10 p-8 flex items-center justify-center">
          <CircularProgress value={72} max={100} size={220} strokeWidth={16} />
        </div>

        {/* Skill Breakdown - Radar Chart */}
        <SkillBreakdown />

        {/* Continue Practice */}
        <ContinuePractice />

        {/* Weekly Goals */}
        <WeeklyGoals />

        {/* Upcoming Assessments - Full width on mobile, half on desktop */}
        <div className="lg:col-span-2">
          <UpcomingAssessments />
        </div>
      </div>
    </div>
  );
}
