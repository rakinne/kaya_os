import { StatusBadge } from "./status-badge";

interface LogEntry {
  timestamp: string;
  paymentIntentId: string;
  status: string;
  xrplTxHash?: string;
}

interface LogPanelProps {
  logs: LogEntry[];
}

export const LogPanel = ({ logs }: LogPanelProps) => {
  return (
    <div className="bg-input-bg border border-border-subtle rounded-lg overflow-hidden">
      <div className="max-h-80 overflow-y-auto">
        {logs.length === 0 ? (
          <div className="p-8 text-center text-text-muted text-sm">
            No updates yet. Connect to start streaming.
          </div>
        ) : (
          <div className="divide-y divide-border-subtle">
            {logs.map((log, index) => (
              <div key={index} className="p-4 hover:bg-muted/20 transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-text-muted font-mono">
                        {log.timestamp}
                      </span>
                      <StatusBadge status={log.status} />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-text-secondary">
                        <span className="text-text-muted">Payment Intent:</span>{" "}
                        <span className="font-mono">{log.paymentIntentId}</span>
                      </p>
                      {log.xrplTxHash && (
                        <p className="text-sm text-text-secondary">
                          <span className="text-text-muted">XRPL TX:</span>{" "}
                          <span className="font-mono text-xs">{log.xrplTxHash}</span>
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
