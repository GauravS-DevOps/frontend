import {
  LayoutDashboard,
  Users,
  Settings,
  FileText,
  BarChart3,
  Home,
  LogIn,
  UserPlus,
  Key,
  User,
  Shield,
  ChevronRight,
  Zap,
  ClipboardList,
  UserCog,
  ShoppingCart,
  CheckSquare,
  PieChart,
  Cog,
  Building2,
  Wrench,
  CalendarCheck,
  UserCheck,
  ClipboardCheck,
  Activity,
  type LucideIcon,
} from 'lucide-react';

// Icon name to component mapping
export const iconMap: Record<string, LucideIcon> = {
  // Navigation icons
  dashboard: LayoutDashboard,
  home: Home,
  users: Users,
  user: User,
  settings: Settings,
  cog: Cog,
  
  // Auth icons
  login: LogIn,
  signup: UserPlus,
  'forgot-password': Key,
  key: Key,
  
  // Feature icons
  reports: BarChart3,
  analytics: PieChart,
  chart: Activity,
  file: FileText,
  
  // Your specific routes
  transformers: Zap,
  tasks: ClipboardList,
  maintenance: Wrench,
  'tasks-maintenance': CalendarCheck,
  'staff-management': UserCog,
  staff: UserCheck,
  'purchase-requests': ShoppingCart,
  purchase: ShoppingCart,
  'approval-workflow': ClipboardCheck,
  approval: CheckSquare,
  
  // Generic icons
  building: Building2,
  shield: Shield,
  security: Shield,
  profile: User,
  
  // Fallback
  default: ChevronRight,
};

// Get icon by name
export function getIcon(name?: string): LucideIcon {
  if (!name) return iconMap.default;
  
  const normalizedName = name.toLowerCase().replace(/[_\s]/g, '-');
  return iconMap[normalizedName] || iconMap.default;
}

// Icon component wrapper
interface IconProps {
  name?: string;
  className?: string;
  size?: number;
}

export const Icon: React.FC<IconProps> = ({ 
  name, 
  className = 'h-4 w-4', 
  size 
}) => {
  const IconComponent = getIcon(name);
  return <IconComponent className={className} size={size} />;
};

export default Icon;
