import {
  Award,
  Briefcase,
  Building2,
  Flag,
  GraduationCap,
  HandHeart,
  HeartPulse,
  Landmark,
  ShieldCheck,
  Sparkles,
  SquareTerminal,
  TrendingUp,
  Users,
  Workflow,
  Zap,
  type LucideIcon,
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  award: Award,
  briefcase: Briefcase,
  building: Building2,
  flag: Flag,
  'graduation-cap': GraduationCap,
  'hand-heart': HandHeart,
  'heart-pulse': HeartPulse,
  landmark: Landmark,
  shield: ShieldCheck,
  sparkles: Sparkles,
  terminal: SquareTerminal,
  'trending-up': TrendingUp,
  users: Users,
  workflow: Workflow,
  zap: Zap,
};

interface IconProps {
  name: string;
  className?: string;
}

export default function Icon({ name, className = 'h-5 w-5' }: IconProps) {
  const Cmp = iconMap[name] ?? Sparkles;
  return <Cmp className={className} aria-hidden="true" />;
}
