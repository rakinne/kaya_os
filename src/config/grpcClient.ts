// gRPC-Web client configuration
// This is a stub for now - will be replaced with actual generated clients

export const GRPC_API_URL = import.meta.env.VITE_KAYA_API_URL || 'http://localhost:8080';

// Mock types matching proto definitions
export interface IngestIDScanRequest {
  merchant_id: string;
  location_id: string;
  id_document_number: string;
  id_document_type: string;
  first_name: string;
  last_name: string;
  date_of_birth: string;
  issuing_state: string;
  raw_scan_reference: string;
}

export interface IngestIDScanResponse {
  customer_id: string;
  is_new: boolean;
  kyc_status: string;
}

export interface CheckEligibilityRequest {
  merchant_id: string;
  location_id: string;
  customer_id: string;
}

export interface CheckEligibilityResponse {
  eligible: boolean;
  reasons: Array<{ code: string; message: string }>;
  kyc_status: string;
}

export interface CreatePaymentIntentRequest {
  merchant_id: string;
  location_id: string;
  terminal_id: string;
  pos_tx_id: string;
  amount_cents: number;
  currency: string;
}

export interface CreatePaymentIntentResponse {
  id: string;
  status: string;
  qr_payload: string;
  expires_at: string;
}

export interface ConfirmPaymentIntentRequest {
  payment_intent_id: string;
}

export interface ConfirmPaymentIntentResponse {
  id: string;
  status: string;
  xrpl_tx_hash?: string;
  reason_declined?: string;
  approved_at?: string;
  declined_at?: string;
}

export interface PaymentUpdate {
  payment_intent_id: string;
  status: string;
  xrpl_tx_hash?: string;
  timestamp: string;
}

// Mock client implementations
export class KycServiceClient {
  async ingestIDScan(request: IngestIDScanRequest): Promise<IngestIDScanResponse> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    return {
      customer_id: `cust_${Math.random().toString(36).substr(2, 9)}`,
      is_new: Math.random() > 0.5,
      kyc_status: Math.random() > 0.7 ? "APPROVED" : "IN_REVIEW"
    };
  }

  async checkEligibility(request: CheckEligibilityRequest): Promise<CheckEligibilityResponse> {
    await new Promise(resolve => setTimeout(resolve, 600));
    
    const eligible = Math.random() > 0.3;
    return {
      eligible,
      reasons: eligible ? [] : [
        { code: "AGE_VERIFICATION_REQUIRED", message: "Additional age verification needed" }
      ],
      kyc_status: "APPROVED"
    };
  }
}

export class PaymentServiceClient {
  async createPaymentIntent(request: CreatePaymentIntentRequest): Promise<CreatePaymentIntentResponse> {
    await new Promise(resolve => setTimeout(resolve, 700));
    
    const intentId = `pi_${Math.random().toString(36).substr(2, 9)}`;
    return {
      id: intentId,
      status: "PENDING",
      qr_payload: `kaya://pay/${intentId}?amount=${request.amount_cents}`,
      expires_at: new Date(Date.now() + 5 * 60 * 1000).toISOString()
    };
  }

  async confirmPaymentIntent(request: ConfirmPaymentIntentRequest): Promise<ConfirmPaymentIntentResponse> {
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    const isApproved = Math.random() > 0.2;
    return {
      id: request.payment_intent_id,
      status: isApproved ? "APPROVED" : "DECLINED",
      xrpl_tx_hash: isApproved ? `0x${Math.random().toString(16).substr(2, 64)}` : undefined,
      reason_declined: isApproved ? undefined : "Insufficient funds",
      approved_at: isApproved ? new Date().toISOString() : undefined,
      declined_at: isApproved ? undefined : new Date().toISOString()
    };
  }

  // Mock stream - in real implementation this would be a gRPC stream
  streamTerminalUpdates(terminalId: string, onUpdate: (update: PaymentUpdate) => void): () => void {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        onUpdate({
          payment_intent_id: `pi_${Math.random().toString(36).substr(2, 9)}`,
          status: ["PENDING", "APPROVED", "DECLINED"][Math.floor(Math.random() * 3)],
          xrpl_tx_hash: Math.random() > 0.5 ? `0x${Math.random().toString(16).substr(2, 64)}` : undefined,
          timestamp: new Date().toISOString()
        });
      }
    }, 3000);

    return () => clearInterval(interval);
  }
}

export const kycClient = new KycServiceClient();
export const paymentClient = new PaymentServiceClient();
