import {
  Search,
  MapPin,
  Sparkles,
  Settings2,
  ClipboardCheck,
  Target,
  Share2,
  Code2,
  HeartPulse,
  GraduationCap,
  Factory,
  Building2,
  Store,
  type LucideIcon,
} from "lucide-react";

export const iconMap: Record<string, LucideIcon> = {
  Search,
  MapPin,
  Sparkles,
  Settings2,
  ClipboardCheck,
  Target,
  Share2,
  Code2,
  HeartPulse,
  GraduationCap,
  Factory,
  Building2,
  Store,
};

export function getIcon(name: string): LucideIcon {
  return iconMap[name] ?? Sparkles;
}
