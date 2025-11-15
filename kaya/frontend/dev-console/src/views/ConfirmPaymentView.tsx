import { useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { KayaCard, KayaCardHeader } from "@/components/ui/kaya-card";
import { FormField, Input } from "@/components/ui/form-field";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";
import { JsonBlock } from "@/components/ui/json-block";
import { paymentClient, ConfirmPaymentIntentResponse } from "@/config/grpcClient";
import { Loader2, AlertCircle } from "lucide-react";

export const ConfirmPaymentView = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [response, setResponse] = useState<ConfirmPaymentIntentResponse | null>(null);

  const [paymentIntentId, setPaymentIntentId] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const result = await paymentClient.confirmPaymentIntent({
        payment_intent_id: paymentIntentId
      });
      setResponse(result);
    } catch (err) {
      setError("We couldn't reach the backend. Make sure it's running on localhost:8080 and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <PageHeader
        title="Confirm Payment"
        subtitle="Check the status of a payment intent and confirm completion."
      />

      <div className="grid gap-6">
        <KayaCard>
          <KayaCardHeader
            title="Payment Intent ID"
            caption="Enter the payment intent ID from the previous step"
          />

          <form onSubmit={handleSubmit} className="space-y-4">
            <FormField
              label="Payment Intent ID"
              helper="The ID returned when creating the payment intent"
              required
            >
              <Input
                value={paymentIntentId}
                onChange={(e) => setPaymentIntentId(e.target.value)}
                placeholder="pi_..."
                required
              />
            </FormField>

            {error && (
              <div className="p-4 rounded-lg bg-[#450A0A] border border-danger/20">
                <p className="text-sm text-danger">{error}</p>
              </div>
            )}

            <Button type="submit" disabled={loading} className="w-full sm:w-auto">
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              Confirm Payment Intent
            </Button>
          </form>
        </KayaCard>

        {response && (
          <>
            <KayaCard>
              <KayaCardHeader title="Payment Confirmation" />
              
              <div className="space-y-4">
                <div>
                  <p className="text-xs text-text-muted mb-1">Payment Intent ID</p>
                  <p className="text-sm font-mono text-foreground">{response.id}</p>
                </div>
                
                <div>
                  <p className="text-xs text-text-muted mb-2">Status</p>
                  <StatusBadge status={response.status} />
                </div>

                {response.xrpl_tx_hash && (
                  <div>
                    <p className="text-xs text-text-muted mb-1">XRPL Transaction Hash</p>
                    <p className="text-xs font-mono text-foreground bg-surface-alt p-3 rounded border border-border-subtle break-all">
                      {response.xrpl_tx_hash}
                    </p>
                  </div>
                )}

                {response.reason_declined && (
                  <div className="p-4 rounded-lg bg-[#450A0A] border border-danger/20">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-danger flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-danger mb-1">Payment Declined</p>
                        <p className="text-sm text-danger/80">{response.reason_declined}</p>
                      </div>
                    </div>
                  </div>
                )}

                {response.approved_at && (
                  <div>
                    <p className="text-xs text-text-muted mb-1">Approved At</p>
                    <p className="text-sm text-text-secondary">
                      {new Date(response.approved_at).toLocaleString()}
                    </p>
                  </div>
                )}

                {response.declined_at && (
                  <div>
                    <p className="text-xs text-text-muted mb-1">Declined At</p>
                    <p className="text-sm text-text-secondary">
                      {new Date(response.declined_at).toLocaleString()}
                    </p>
                  </div>
                )}
              </div>
            </KayaCard>

            <JsonBlock data={response} />
          </>
        )}
      </div>
    </div>
  );
};
