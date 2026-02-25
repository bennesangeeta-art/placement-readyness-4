import { detectCategories } from './skillExtractor';

export interface ReadinessInput {
  jdText: string;
  company: string;
  role: string;
}

export function calculateReadinessScore(input: ReadinessInput): number {
  let score = 35; // Base score

  // +5 per detected category (max 30)
  const categories = detectCategories(input.jdText);
  const categoryBonus = Math.min(categories.length * 5, 30);
  score += categoryBonus;

  // +10 if company name provided
  if (input.company.trim().length > 0) {
    score += 10;
  }

  // +10 if role provided
  if (input.role.trim().length > 0) {
    score += 10;
  }

  // +10 if JD length > 800 chars
  if (input.jdText.length > 800) {
    score += 10;
  }

  // Cap at 100
  return Math.min(score, 100);
}

export function getReadinessLevel(score: number): string {
  if (score >= 80) return 'Excellent';
  if (score >= 60) return 'Good';
  if (score >= 40) return 'Fair';
  return 'Needs Work';
}

export function getReadinessColor(score: number): string {
  if (score >= 80) return 'text-green-500';
  if (score >= 60) return 'text-primary';
  if (score >= 40) return 'text-yellow-500';
  return 'text-red-500';
}
