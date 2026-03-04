import { Badge } from "./ui/badge"
import { SiLinux } from 'react-icons/si'
import { FaWindows } from 'react-icons/fa'
import { Signal, SignalHigh, SignalLow, SignalMedium, SignalZeroIcon } from "lucide-react"
import { cn } from "@/lib/utils";

const OverlaidSignal = ({ level }: { level: number }) => {
  const percentage = (level / 5) * 100;

  return (
    <div className="relative mr-2 h-3 w-3 flex-shrink-0">
      <Signal className="absolute inset-0 h-3 w-3 opacity-20" />
      <div 
        className="absolute inset-0 overflow-hidden" 
        style={{ clipPath: `inset(0 ${100 - percentage}% 0 0)` }}
      >
        <Signal className="h-3 w-3" />
      </div>
    </div>
  );
};

export const tagConfig = {
  Linux: { 
    icon: <SiLinux className="mr-1" />, 
    styles: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800" 
  },
  Windows: { 
    icon: <FaWindows className="mr-1" />, 
    styles: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200 dark:border-blue-800" 
  },
  'Very Easy': {
    icon: <OverlaidSignal level={1} />, 
    styles: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800" 
  },
  Easy: { 
    icon: <OverlaidSignal level={2} />, 
    styles: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800" 
  },
  Medium: { 
    icon: <OverlaidSignal level={3} />, 
    styles: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 border-amber-200 dark:border-amber-800" 
  },
  Hard: { 
    icon: <OverlaidSignal level={4} />, 
    styles: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400 border-orange-200 dark:border-orange-800" 
  },
  Insane: { 
    icon: <OverlaidSignal level={5} />, 
    styles: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800" 
  },
} as const;

interface SmartBadgeProps {
  tagName: string;
}

export const SmartBadge = ({ tagName }: SmartBadgeProps) => {
  const config = tagConfig[tagName as keyof typeof tagConfig];

  if (!config) {
    return <Badge variant="outline">{tagName}</Badge>;
  }

  return (
    <Badge 
      variant="outline" 
      className={cn("flex items-center w-fit px-2 py-0.5 font-semibold transition-colors", config.styles)}
    >
      {config.icon}
      {tagName}
    </Badge>
  );
};