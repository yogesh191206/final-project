import {
  BookOpen, Code2, Landmark, Wallet, BrainCircuit, Briefcase, Leaf,
  HelpCircle, Newspaper, Users, Palette, Braces, FileCode, Coffee,
  Terminal, GitBranch, GitFork, Database, Atom, Scroll, Crown, Gem,
  Castle, Flag, Building2, PiggyBank, TrendingUp, Calculator,
  ShieldCheck, Receipt, BarChart3, LineChart, Smartphone, MessageSquare,
  Bot, Sparkles, Star, Cpu, Network, FileText, UserCheck, Link2,
  MessageCircle, Map, Wheat, Pill, Building, BookMarked,
  Utensils, Award, Flame, Trophy, type LucideIcon,
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  BookOpen, Code2, Landmark, Wallet, BrainCircuit, Briefcase, Leaf,
  HelpCircle, Newspaper, Users, Palette, Braces, FileCode, Coffee,
  Terminal, GitBranch, GitFork, Database, Atom, Scroll, Crown, Gem,
  Castle, Flag, Building2, PiggyBank, TrendingUp, Calculator,
  ShieldCheck, Receipt, BarChart3, LineChart, Smartphone, MessageSquare,
  Bot, Sparkles, Star, Cpu, Network, FileText, UserCheck, Link2,
  MessageCircle, Map, Wheat, Pill, Building, BookMarked,
  Utensils, Award, Flame, Trophy,
};

export function getIcon(name: string): LucideIcon {
  return iconMap[name] ?? BookOpen;
}
