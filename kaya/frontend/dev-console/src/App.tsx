import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppShell } from "./components/layout/AppShell";
import { KycView } from "./views/KycView";
import { CreatePaymentIntentView } from "./views/CreatePaymentIntentView";
import { ConfirmPaymentView } from "./views/ConfirmPaymentView";
import { TerminalStreamView } from "./views/TerminalStreamView";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AppShell>
          <Routes>
            <Route path="/" element={<KycView />} />
            <Route path="/create-payment" element={<CreatePaymentIntentView />} />
            <Route path="/confirm-payment" element={<ConfirmPaymentView />} />
            <Route path="/terminal-stream" element={<TerminalStreamView />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AppShell>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
