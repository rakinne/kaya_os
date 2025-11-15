import { useState } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { KayaCard, KayaCardHeader } from "@/components/ui/kaya-card";
import { FormField, Input, Select } from "@/components/ui/form-field";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/status-badge";
import { JsonBlock } from "@/components/ui/json-block";
import { kycClient, IngestIDScanResponse, CheckEligibilityResponse } from "@/config/grpcClient";
import { Loader2 } from "lucide-react";

export const KycView = () => {
  const [loading, setLoading] = useState(false);
  const [checkingEligibility, setCheckingEligibility] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [scanResponse, setScanResponse] = useState<IngestIDScanResponse | null>(null);
  const [eligibilityResponse, setEligibilityResponse] = useState<CheckEligibilityResponse | null>(null);

  const [formData, setFormData] = useState({
    merchant_id: "merch_123",
    location_id: "loc_456",
    id_document_number: "D1234567",
    id_document_type: "DL",
    first_name: "Jordan",
    last_name: "Smith",
    date_of_birth: "1995-06-15",
    issuing_state: "CA",
    raw_scan_reference: "scan_ref_789"
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await kycClient.ingestIDScan(formData);
      setScanResponse(response);
    } catch (err) {
      setError("We couldn't reach the backend. Make sure it's running on localhost:8080 and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCheckEligibility = async () => {
    if (!scanResponse) return;
    
    setCheckingEligibility(true);
    setError(null);

    try {
      const response = await kycClient.checkEligibility({
        merchant_id: formData.merchant_id,
        location_id: formData.location_id,
        customer_id: scanResponse.customer_id
      });
      setEligibilityResponse(response);
    } catch (err) {
      setError("Could not check eligibility. Please try again.");
    } finally {
      setCheckingEligibility(false);
    }
  };

  return (
    <div>
      <PageHeader
        title="ID Scan / KYC"
        subtitle="Capture customer ID and run KYC before starting a payment."
      />

      <div className="grid gap-6">
        <KayaCard>
          <KayaCardHeader
            title="Scan Customer ID"
            caption="Used at the counter to verify age and compliance before purchase."
          />

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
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
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormField label="ID Document Number" required>
                <Input
                  value={formData.id_document_number}
                  onChange={(e) => setFormData({ ...formData, id_document_number: e.target.value })}
                  required
                />
              </FormField>

              <FormField label="ID Document Type" required>
                <Select
                  value={formData.id_document_type}
                  onChange={(e) => setFormData({ ...formData, id_document_type: e.target.value })}
                  required
                >
                  <option value="DL">Driver's License</option>
                  <option value="PASSPORT">Passport</option>
                  <option value="STATE_ID">State ID</option>
                </Select>
              </FormField>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormField label="First Name" required>
                <Input
                  value={formData.first_name}
                  onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
                  required
                />
              </FormField>

              <FormField label="Last Name" required>
                <Input
                  value={formData.last_name}
                  onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                  required
                />
              </FormField>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormField label="Customer date of birth (YYYY-MM-DD)" required>
                <Input
                  type="date"
                  value={formData.date_of_birth}
                  onChange={(e) => setFormData({ ...formData, date_of_birth: e.target.value })}
                  required
                />
              </FormField>

              <FormField label="Issuing State" required>
                <Input
                  value={formData.issuing_state}
                  onChange={(e) => setFormData({ ...formData, issuing_state: e.target.value })}
                  maxLength={2}
                  placeholder="CA"
                  required
                />
              </FormField>
            </div>

            <FormField label="Raw Scan Reference" helper="Optional reference from the scanning device">
              <Input
                value={formData.raw_scan_reference}
                onChange={(e) => setFormData({ ...formData, raw_scan_reference: e.target.value })}
              />
            </FormField>

            {error && (
              <div className="p-4 rounded-lg bg-[#450A0A] border border-danger/20">
                <p className="text-sm text-danger">{error}</p>
              </div>
            )}

            <Button type="submit" disabled={loading} className="w-full sm:w-auto">
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              Scan and Process ID
            </Button>
          </form>
        </KayaCard>

        {scanResponse && (
          <>
            <KayaCard>
              <KayaCardHeader title="Last KYC Result" />
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-text-muted mb-1">Customer ID</p>
                    <p className="text-sm font-mono text-foreground">{scanResponse.customer_id}</p>
                  </div>
                  <div>
                    <p className="text-xs text-text-muted mb-1">New Customer</p>
                    <p className="text-sm text-foreground">{scanResponse.is_new ? "Yes" : "No"}</p>
                  </div>
                </div>
                
                <div>
                  <p className="text-xs text-text-muted mb-2">KYC Status</p>
                  <StatusBadge status={scanResponse.kyc_status} />
                </div>

                <div className="pt-4 border-t border-border-subtle">
                  <Button
                    onClick={handleCheckEligibility}
                    disabled={checkingEligibility}
                    variant="outline"
                  >
                    {checkingEligibility && <Loader2 className="w-4 h-4 animate-spin" />}
                    Check Eligibility
                  </Button>
                </div>
              </div>
            </KayaCard>

            {eligibilityResponse && (
              <KayaCard>
                <KayaCardHeader title="Eligibility Check" />
                
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-text-muted mb-2">Eligible for Purchase</p>
                    <StatusBadge status={eligibilityResponse.eligible ? "APPROVED" : "DECLINED"} />
                  </div>

                  {!eligibilityResponse.eligible && eligibilityResponse.reasons.length > 0 && (
                    <div>
                      <p className="text-xs text-text-muted mb-2">Reasons</p>
                      <div className="space-y-2">
                        {eligibilityResponse.reasons.map((reason, idx) => (
                          <div key={idx} className="p-3 bg-surface-alt rounded-lg border border-border-subtle">
                            <p className="text-xs font-mono text-warning mb-1">{reason.code}</p>
                            <p className="text-sm text-text-secondary">{reason.message}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <p className="text-xs text-text-muted mb-2">KYC Status</p>
                    <StatusBadge status={eligibilityResponse.kyc_status} />
                  </div>
                </div>
              </KayaCard>
            )}

            <JsonBlock data={scanResponse} />
            {eligibilityResponse && <JsonBlock data={eligibilityResponse} title="Eligibility Response JSON" />}
          </>
        )}
      </div>
    </div>
  );
};
