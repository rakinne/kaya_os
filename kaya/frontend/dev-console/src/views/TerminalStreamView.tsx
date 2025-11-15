import { useState, useEffect, useRef } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { KayaCard, KayaCardHeader } from "@/components/ui/kaya-card";
import { FormField, Input } from "@/components/ui/form-field";
import { Button } from "@/components/ui/button";
import { LogPanel } from "@/components/ui/log-panel";
import { paymentClient } from "@/config/grpcClient";
import { Radio, Power } from "lucide-react";

interface LogEntry {
  timestamp: string;
  paymentIntentId: string;
  status: string;
  xrplTxHash?: string;
}

export const TerminalStreamView = () => {
  const [terminalId, setTerminalId] = useState("term_789");
  const [isConnected, setIsConnected] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const unsubscribeRef = useRef<(() => void) | null>(null);

  const handleConnect = () => {
    if (isConnected) return;

    setIsConnected(true);
    unsubscribeRef.current = paymentClient.streamTerminalUpdates(terminalId, (update) => {
      const newLog: LogEntry = {
        timestamp: new Date().toLocaleTimeString(),
        paymentIntentId: update.payment_intent_id,
        status: update.status,
        xrplTxHash: update.xrpl_tx_hash
      };
      
      setLogs((prev) => [newLog, ...prev]);
    });
  };

  const handleDisconnect = () => {
    if (unsubscribeRef.current) {
      unsubscribeRef.current();
      unsubscribeRef.current = null;
    }
    setIsConnected(false);
  };

  useEffect(() => {
    return () => {
      if (unsubscribeRef.current) {
        unsubscribeRef.current();
      }
    };
  }, []);

  return (
    <div>
      <PageHeader
        title="Terminal Stream"
        subtitle="Live updates from a specific terminal showing payment events as they happen."
      />

      <div className="grid gap-6">
        <KayaCard>
          <KayaCardHeader
            title="Stream Configuration"
            caption="Connect to a terminal to see real-time payment updates"
          />

          <div className="space-y-4">
            <FormField
              label="Terminal ID"
              helper="The terminal you want to monitor"
            >
              <Input
                value={terminalId}
                onChange={(e) => setTerminalId(e.target.value)}
                disabled={isConnected}
                placeholder="term_..."
              />
            </FormField>

            <div className="flex items-center gap-3">
              {!isConnected ? (
                <Button onClick={handleConnect}>
                  <Radio className="w-4 h-4" />
                  Connect
                </Button>
              ) : (
                <Button onClick={handleDisconnect} variant="destructive">
                  <Power className="w-4 h-4" />
                  Disconnect
                </Button>
              )}

              {isConnected && (
                <div className="flex items-center gap-2 text-sm text-success">
                  <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
                  <span>Streaming</span>
                </div>
              )}
            </div>
          </div>
        </KayaCard>

        <KayaCard>
          <KayaCardHeader
            title="Payment Updates"
            caption={`${logs.length} update${logs.length !== 1 ? 's' : ''} received`}
          />
          
          <LogPanel logs={logs} />
        </KayaCard>
      </div>
    </div>
  );
};
