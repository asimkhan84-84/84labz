import {
  Bot,
  Workflow,
  Plug,
  Sparkles,
  Zap,
  Layers,
  ShieldCheck,
  Brain,
  Rocket,
  Users,
  Target,
  BarChart3,
  type LucideIcon,
} from 'lucide-react';

export const ICON_MAP: Record<string, LucideIcon> = {
  Bot,
  Workflow,
  Plug,
  Sparkles,
  Zap,
  Layers,
  ShieldCheck,
  Brain,
  Rocket,
  Users,
  Target,
  BarChart3,
};

export function getIcon(name: string): LucideIcon {
  return ICON_MAP[name] ?? Sparkles;
}
