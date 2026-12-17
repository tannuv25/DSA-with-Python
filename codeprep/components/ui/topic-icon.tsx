import {
  ArrowDownUp,
  Binary,
  Boxes,
  Code2,
  GitBranch,
  GitFork,
  Grid2X2,
  Hash,
  Layers3,
  Link2,
  List,
  MoveHorizontal,
  Network,
  Repeat2,
  Route,
  ScanSearch,
  Search,
  Table2,
  Type,
  Waypoints,
  Workflow,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  ArrowDownUp,
  Binary,
  Boxes,
  GitBranch,
  GitFork,
  Grid2X2,
  Hash,
  Layers3,
  Link2,
  List,
  MoveHorizontal,
  Network,
  Repeat2,
  Route,
  ScanSearch,
  Search,
  Table2,
  Type,
  Waypoints,
  Workflow,
};

export function TopicIcon({ name, size = 18 }: { name: string; size?: number }) {
  const Icon = icons[name] ?? Code2;
  return <Icon size={size} strokeWidth={1.8} aria-hidden="true" />;
}
