# KayaOS Dev Console

A minimal internal test UI for exercising KayaOS backend gRPC-Web APIs. This is a **developer console**, not production POS software.

## Overview

KayaOS is a cannabis point-of-sale payments solution. This frontend helps developers test and debug the main payment and KYC flows end-to-end while building out the backend.

The UI implements the **KayaOS Console Design Language (K-CDL)** — a Black-centered design ethos that emphasizes clarity, dignity, and calm professionalism.

## Tech Stack

- **React** + **TypeScript** (Vite)
- **gRPC-Web** for backend communication
- **Tailwind CSS** for styling
- **K-CDL Design System** (dark theme, Kaya green accents)

## Features

The console provides 4 main panels:

### 1. ID Scan / KYC
- Capture customer ID information
- Submit KYC verification requests
- Check customer eligibility for purchase
- View KYC status and results

### 2. Create Payment Intent
- Generate payment intents at checkout
- Display QR codes for customer scanning
- View payment details and expiration

### 3. Confirm Payment
- Check payment intent status
- View XRPL transaction hashes
- See approval/decline reasons
- Debug payment confirmation flows

### 4. Terminal Stream
- Connect to live terminal updates
- Monitor real-time payment events
- View streaming payment status changes
- Track XRPL transactions as they happen

## Installation

```bash
# Install dependencies
npm install

# Or if you prefer bun
bun install
```

## Configuration

The app connects to your local gRPC-Web backend. Configure the API URL using an environment variable:

```bash
# Create a .env file
VITE_KAYA_API_URL=http://localhost:8080
```

**Default**: If not set, the app uses `http://localhost:8080`.

## Running the Dev Server

```bash
# Start development server
npm run dev

# Or with bun
bun run dev
```

The console will be available at `http://localhost:8080` (or the port Vite assigns).

## Backend Requirements

This UI expects a Go gRPC server wrapped with `grpc-web` running at the configured URL (default: `localhost:8080`).

### Required Proto Services

The backend should implement:

1. **KycService** (`kaya/v1/kyc.proto`)
   - `IngestIDScan` - Process ID scans
   - `CheckEligibility` - Verify purchase eligibility

2. **PaymentService** (`kaya/v1/payment.proto`)
   - `CreatePaymentIntent` - Generate payment QR codes
   - `ConfirmPaymentIntent` - Check payment status
   - `TerminalStream` - Stream real-time updates

## Design System

The console uses **K-CDL** (KayaOS Console Design Language):

### Colors
- **Background**: `#050608` (deep dark)
- **Surface**: `#0B1015` (card backgrounds)
- **Accent**: `#22C55E` (Kaya green)
- **Text**: Light grays with high contrast

### Typography
- **Body**: System sans-serif (Inter-style)
- **Code**: Monospace for IDs and JSON
- **Sizes**: 12-24px, calm and readable

### Voice
- Plain, respectful language
- Cannabis-aware context
- No policing terminology
- Clear, actionable error messages

## Development Notes

### Mock Data
Currently, the gRPC client uses mock implementations for testing. Replace `/src/config/grpcClient.ts` with actual generated TypeScript stubs from your `.proto` files.

### Generated Clients
To use real gRPC-Web clients:

1. Generate TypeScript stubs from proto files:
   ```bash
   protoc --js_out=import_style=commonjs,binary:. \
          --grpc-web_out=import_style=typescript,mode=grpcwebtext:. \
          proto/kaya/v1/*.proto
   ```

2. Place generated files in `src/grpc/kaya/v1/`

3. Update imports in `/src/config/grpcClient.ts`

### State Management
- Each view manages its own form state
- Responses are displayed in both pretty and raw JSON formats
- Loading and error states are handled per-view

## Project Structure

```
src/
├── components/
│   ├── layout/          # AppShell, PageHeader
│   └── ui/              # Reusable components (Card, Button, etc.)
├── config/
│   └── grpcClient.ts    # API client configuration
├── views/               # Main panel components
│   ├── KycView.tsx
│   ├── CreatePaymentIntentView.tsx
│   ├── ConfirmPaymentView.tsx
│   └── TerminalStreamView.tsx
├── App.tsx              # Main app with routing
└── index.css            # K-CDL design tokens
```

## Building for Production

```bash
npm run build

# Or with bun
bun run build
```

Output will be in the `dist/` directory.

## Important Notes

⚠️ **This is NOT production POS software**

This console is for:
- ✅ Backend API testing
- ✅ Flow verification
- ✅ Debugging gRPC calls
- ✅ Viewing raw responses

This console is NOT for:
- ❌ Customer-facing checkout
- ❌ Production payment processing
- ❌ Live retail environments

## Support

For backend API questions or proto definitions, refer to:
- `kaya/backend/proto/kaya/v1/payment.proto`
- `kaya/backend/proto/kaya/v1/kyc.proto`

For frontend issues, check:
- Design system tokens in `src/index.css`
- Component implementations in `src/components/`
- View logic in `src/views/`

---

Built with care for KayaOS • Black-led cannabis fintech
