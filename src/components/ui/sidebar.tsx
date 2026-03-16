import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn } from '../../lib/utils';

// Context for sidebar state
interface SidebarContextValue {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  isMobile: boolean;
}

const SidebarContext = React.createContext<SidebarContextValue | null>(null);

export const useSidebar = () => {
  const context = React.useContext(SidebarContext);
  if (!context) {
    throw new Error('useSidebar must be used within a SidebarProvider');
  }
  return context;
};

// Sidebar Provider
interface SidebarProviderProps {
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export const SidebarProvider: React.FC<SidebarProviderProps> = ({
  children,
  defaultOpen = true,
}) => {
  const [isOpen, setIsOpen] = React.useState(defaultOpen);
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth < 768) {
        setIsOpen(false);
      }
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <SidebarContext.Provider value={{ isOpen, setIsOpen, isMobile }}>
      {children}
    </SidebarContext.Provider>
  );
};

// Sidebar Trigger (toggle button)
export const SidebarTrigger: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({
  className,
  ...props
}) => {
  const { isOpen, setIsOpen } = useSidebar();

  return (
    <button
      type="button"
      onClick={() => setIsOpen(!isOpen)}
      className={cn(
        'inline-flex items-center justify-center rounded-md p-2 text-sidebar-foreground hover:bg-sidebar-accent transition-colors',
        className
      )}
      {...props}
    >
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
      </svg>
      <span className="sr-only">Toggle sidebar</span>
    </button>
  );
};

// Main Sidebar
interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> {
  side?: 'left' | 'right';
}

export const Sidebar: React.FC<SidebarProps> = ({
  className,
  children,
  side = 'left',
  style,
  ...props
}) => {
  const { isOpen, setIsOpen, isMobile } = useSidebar();
  
  // Check if custom background is applied
  const hasCustomBg = style && 'backgroundColor' in style;

  // Mobile overlay
  if (isMobile) {
    return (
      <>
        {/* Backdrop */}
        {isOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setIsOpen(false)}
          />
        )}
        {/* Sidebar */}
        <aside
          className={cn(
            'fixed top-0 z-50 h-full w-64 transition-transform duration-300',
            !hasCustomBg && 'bg-sidebar border-r border-sidebar-border',
            hasCustomBg && 'border-r border-white/20',
            side === 'left' ? 'left-0' : 'right-0',
            isOpen
              ? 'translate-x-0'
              : side === 'left'
              ? '-translate-x-full'
              : 'translate-x-full',
            className
          )}
          style={style}
          {...props}
        >
          <div className="flex flex-col h-full">{children}</div>
        </aside>
      </>
    );
  }

  // Desktop sidebar
  return (
    <aside
      className={cn(
        'hidden md:flex flex-col shrink-0 transition-all duration-300',
        !hasCustomBg && 'bg-sidebar border-r border-sidebar-border',
        hasCustomBg && 'border-r border-white/20',
        className
      )}
      style={style}
      {...props}
    >
      {children}
    </aside>
  );
};

// Sidebar Inset (main content area next to sidebar)
export const SidebarInset: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className,
  children,
  ...props
}) => {
  return (
    <div className={cn('flex flex-1 flex-col', className)} {...props}>
      {children}
    </div>
  );
};

// Sidebar Header
export const SidebarHeader: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className,
  ...props
}) => {
  return <div className={cn('flex flex-col gap-2', className)} {...props} />;
};

// Sidebar Content
export const SidebarContent: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className,
  ...props
}) => {
  return <div className={cn('flex-1 overflow-auto', className)} {...props} />;
};

// Sidebar Footer
export const SidebarFooter: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className,
  ...props
}) => {
  return <div className={cn('flex flex-col gap-2', className)} {...props} />;
};

// Sidebar Menu
export const SidebarMenu: React.FC<React.HTMLAttributes<HTMLUListElement>> = ({
  className,
  ...props
}) => {
  return <ul className={cn('flex flex-col gap-1', className)} {...props} />;
};

// Sidebar Menu Item
export const SidebarMenuItem: React.FC<React.HTMLAttributes<HTMLLIElement>> = ({
  className,
  ...props
}) => {
  return <li className={cn('', className)} {...props} />;
};

// Sidebar Menu Button
interface SidebarMenuButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  isActive?: boolean;
}

export const SidebarMenuButton = React.forwardRef<HTMLButtonElement, SidebarMenuButtonProps>(
  ({ className, asChild = false, isActive = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';

    return (
      <Comp
        ref={ref}
        className={cn(
          'flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm font-medium transition-colors',
          'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
          isActive && 'bg-sidebar-accent text-sidebar-accent-foreground',
          className
        )}
        {...props}
      />
    );
  }
);
SidebarMenuButton.displayName = 'SidebarMenuButton';

// Sidebar Menu Sub (for nested items)
export const SidebarMenuSub: React.FC<React.HTMLAttributes<HTMLUListElement>> = ({
  className,
  ...props
}) => {
  return (
    <ul
      className={cn('ml-6 mt-1 flex flex-col gap-1 border-l border-sidebar-border pl-2', className)}
      {...props}
    />
  );
};

// Sidebar Menu Sub Item
export const SidebarMenuSubItem: React.FC<React.HTMLAttributes<HTMLLIElement>> = ({
  className,
  ...props
}) => {
  return <li className={cn('', className)} {...props} />;
};

// Sidebar Menu Sub Button
interface SidebarMenuSubButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  isActive?: boolean;
}

export const SidebarMenuSubButton = React.forwardRef<HTMLButtonElement, SidebarMenuSubButtonProps>(
  ({ className, asChild = false, isActive = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';

    return (
      <Comp
        ref={ref}
        className={cn(
          'flex items-center gap-2 w-full px-3 py-1.5 rounded-md text-sm transition-colors',
          'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
          isActive && 'bg-sidebar-accent text-sidebar-accent-foreground',
          className
        )}
        {...props}
      />
    );
  }
);
SidebarMenuSubButton.displayName = 'SidebarMenuSubButton';

// Sidebar Group
export const SidebarGroup: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className,
  ...props
}) => {
  return <div className={cn('flex flex-col gap-1', className)} {...props} />;
};

// Sidebar Group Label
export const SidebarGroupLabel: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className,
  ...props
}) => {
  return (
    <div
      className={cn(
        'px-3 py-2 text-xs font-semibold text-sidebar-foreground/50 uppercase tracking-wider',
        className
      )}
      {...props}
    />
  );
};
