import {
  Activity,
  BarChart3,
  Building2,
  Clock,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileText,
  Globe,
  GraduationCap,
  Layers,
  Play,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Sprout,
  Truck,
  Users,
  Workflow,
  Zap,
} from 'lucide-react';
import type { IndustryIconType } from '../../data/industrySolutions';

interface IndustryIconProps {
  type: IndustryIconType;
  className?: string;
}

export function IndustryIcon({
  type,
  className = 'w-5 h-5 text-[#E32636]',
}: IndustryIconProps) {
  const props = { className, strokeWidth: 1.85, 'aria-hidden': true as const };

  switch (type) {
    case 'code':
      return <Code2 {...props} />;
    case 'cpu':
      return <Cpu {...props} />;
    case 'cloud':
      return <Cloud {...props} />;
    case 'database':
      return <Database {...props} />;
    case 'workflow':
      return <Workflow {...props} />;
    case 'shield':
      return <ShieldCheck {...props} />;
    case 'zap':
      return <Zap {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'barChart':
      return <BarChart3 {...props} />;
    case 'globe':
      return <Globe {...props} />;
    case 'clock':
      return <Clock {...props} />;
    case 'activity':
      return <Activity {...props} />;
    case 'building':
      return <Building2 {...props} />;
    case 'truck':
      return <Truck {...props} />;
    case 'shoppingBag':
      return <ShoppingBag {...props} />;
    case 'graduationCap':
      return <GraduationCap {...props} />;
    case 'play':
      return <Play {...props} />;
    case 'sprout':
      return <Sprout {...props} />;
    case 'users':
      return <Users {...props} />;
    case 'fileText':
      return <FileText {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'smartphone':
      return <Smartphone {...props} />;
  }
}
