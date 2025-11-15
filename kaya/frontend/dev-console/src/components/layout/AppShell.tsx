import { ReactNode } from "react";
import { NavLink } from "@/components/NavLink";
import { QrCode, Shield, CheckCircle2, Radio } from "lucide-react";

interface AppShellProps {
  children: ReactNode;
}

export const AppShell = ({ children }: AppShellProps) => {
  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 bg-surface-alt border-r border-border-subtle flex flex-col">
        <div className="p-6 border-b border-border-subtle">
          <h1 className="text-xl font-semibold text-foreground">KayaOS</h1>
          <p className="text-xs text-text-muted mt-1">Dev Console</p>
          <div className="mt-3 inline-flex items-center px-2 py-1 rounded-full bg-tag-bg text-tag-text text-xs font-medium">
            LOCAL
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-1">
          <NavLink
            to="/"
            end
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-text-muted hover:bg-muted/50 transition-colors"
            activeClassName="bg-muted text-foreground font-medium border-l-2 border-accent"
          >
            <Shield className="w-5 h-5" />
            <span className="text-sm">ID Scan / KYC</span>
          </NavLink>
          
          <NavLink
            to="/create-payment"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-text-muted hover:bg-muted/50 transition-colors"
            activeClassName="bg-muted text-foreground font-medium border-l-2 border-accent"
          >
            <QrCode className="w-5 h-5" />
            <span className="text-sm">Create Payment Intent</span>
          </NavLink>
          
          <NavLink
            to="/confirm-payment"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-text-muted hover:bg-muted/50 transition-colors"
            activeClassName="bg-muted text-foreground font-medium border-l-2 border-accent"
          >
            <CheckCircle2 className="w-5 h-5" />
            <span className="text-sm">Confirm Payment</span>
          </NavLink>
          
          <NavLink
            to="/terminal-stream"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-text-muted hover:bg-muted/50 transition-colors"
            activeClassName="bg-muted text-foreground font-medium border-l-2 border-accent"
          >
            <Radio className="w-5 h-5" />
            <span className="text-sm">Terminal Stream</span>
          </NavLink>
        </nav>
        
        <div className="p-4 border-t border-border-subtle">
          <p className="text-xs text-text-muted">
            Backend: <span className="font-mono text-text-secondary">localhost:8080</span>
          </p>
        </div>
      </aside>
      
      {/* Main content */}
      <main className="flex-1 overflow-auto">
        <div className="p-6 md:p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};
