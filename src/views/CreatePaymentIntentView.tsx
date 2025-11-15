import { useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { KayaCard, KayaCardHeader } from "@/components/ui/kaya-card";
import { FormField, Input, Select } from "@/components/ui/form-field";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";
import { JsonBlock } from "@/components/ui/json-block";
import { paymentClient, CreatePaymentIntentResponse } from "@/config/grpcClient";
import { Loader2 } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

export const CreatePaymentIntentView = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [response, setResponse] = useState<CreatePaymentIntentResponse | null>(null);

  const [formData, setFormData] = useState({
    merchant_id: "merch_123",
    location_id: "loc_456",
    terminal_id: "term_789",
    pos_tx_id: `tx_${Date.now()}`,
    amount_cents: 4500,
    currency: "USD"
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const result = await paymentClient.createPaymentIntent(formData);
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
        title="Create Payment Intent"
        subtitle="Generate a payment QR code for the customer to scan at checkout."
      />

      <div className="grid gap-6">
        <KayaCard>
          <KayaCardHeader
            title="Payment Details"
            caption="Terminal ID at this register"
          />

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <FormField label="Merchant ID" required>
                <Input
                  value={formData.merchant_id}
                  onChange={(e) => setFormData({ ...formData, merchant_id: e.target.value })}
                  required
                />
              </FormField>

              <FormField label="Location ID" required>
                <Input
                  value={formData.location_id}
                  onChange={(e) => setFormData({ ...formData, location_id: e.target.value })}
                  required
                />
              </FormField>

              <FormField label="Terminal ID" required>
                <Input
                  value={formData.terminal_id}
                  onChange={(e) => setFormData({ ...formData, terminal_id: e.target.value })}
                  required
                />
              </FormField>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormField label="POS Transaction ID" required>
                <Input
                  value={formData.pos_tx_id}
                  onChange={(e) => setFormData({ ...formData, pos_tx_id: e.target.value })}
                  required
                />
              </FormField>

              <FormField label="Currency" required>
                <Select
                  value={formData.currency}
                  onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                  required
                >
                  <option value="USD">USD</option>
                  <option value="CAD">CAD</option>
                  <option value="EUR">EUR</option>
                </Select>
              </FormField>
            </div>

            <FormField
              label="Amount (cents)"
              helper="Enter the amount in cents (e.g., 4500 for $45.00)"
              required
            >
              <Input
                type="number"
                value={formData.amount_cents}
                onChange={(e) => setFormData({ ...formData, amount_cents: parseInt(e.target.value) || 0 })}
                required
                min="1"
              />
            </FormField>

            {error && (
              <div className="p-4 rounded-lg bg-[#450A0A] border border-danger/20">
                <p className="text-sm text-danger">{error}</p>
              </div>
            )}

            <Button type="submit" disabled={loading} className="w-full sm:w-auto">
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              Create Payment Intent
            </Button>
          </form>
        </KayaCard>

        {response && (
          <>
            <KayaCard>
              <KayaCardHeader title="Payment Intent Created" />
              
              <div className="space-y-6">
                <div className="flex items-start justify-between gap-6">
                  <div className="flex-1 space-y-4">
                    <div>
                      <p className="text-xs text-text-muted mb-1">Payment Intent ID</p>
                      <p className="text-sm font-mono text-foreground break-all">{response.id}</p>
                    </div>
                    
                    <div>
                      <p className="text-xs text-text-muted mb-2">Status</p>
                      <StatusBadge status={response.status} />
                    </div>

                    <div>
                      <p className="text-xs text-text-muted mb-1">Expires At</p>
                      <p className="text-sm text-text-secondary">
                        {new Date(response.expires_at).toLocaleString()}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-text-muted mb-1">QR Payload</p>
                      <p className="text-xs font-mono text-text-secondary break-all bg-surface-alt p-2 rounded border border-border-subtle">
                        {response.qr_payload}
                      </p>
                    </div>
                  </div>

                  <div className="flex-shrink-0">
                    <div className="p-4 bg-white rounded-lg">
                      <QRCodeSVG value={response.qr_payload} size={160} />
                    </div>
                    <p className="text-xs text-text-muted text-center mt-2">Customer scans this</p>
                  </div>
                </div>
              </div>
            </KayaCard>

            <JsonBlock data={response} />
          </>
        )}
      </div>
    </div>
  );
};
