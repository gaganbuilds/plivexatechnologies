import {
  BarChart3,
  Bot,
  Clock,
  Code2,
  Compass,
  Cpu,
  Database,
  FileText,
  Globe,
  Layers,
  MessageSquare,
  Server,
  ShieldCheck,
  Sparkles,
  Workflow,
  Zap,
} from 'lucide-react';
import type { TechnologyIconType } from '../../data/technologies';

interface TechnologyIconProps {
  type: TechnologyIconType;
  className?: string;
}

export function TechnologyIcon({
  type,
  className = 'w-5 h-5 text-[#E32636]',
}: TechnologyIconProps) {
  const props = { className, strokeWidth: 1.85, 'aria-hidden': true as const };

  switch (type) {
    case 'cpu':
      return <Cpu {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'database':
      return <Database {...props} />;
    case 'shield':
      return <ShieldCheck {...props} />;
    case 'code':
      return <Code2 {...props} />;
    case 'zap':
      return <Zap {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'workflow':
      return <Workflow {...props} />;
    case 'barChart':
      return <BarChart3 {...props} />;
    case 'globe':
      return <Globe {...props} />;
    case 'clock':
      return <Clock {...props} />;
    case 'messageSquare':
      return <MessageSquare {...props} />;
    case 'fileText':
      return <FileText {...props} />;
    case 'server':
      return <Server {...props} />;
    case 'bot':
      return <Bot {...props} />;
    case 'compass':
      return <Compass {...props} />;
  }
}
