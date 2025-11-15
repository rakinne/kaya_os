package main

import (
	"log"
	"net/http"
	"os"

	"github.com/improbable-eng/grpc-web/go/grpcweb"
	"google.golang.org/grpc"

	kayapb "kayaos/kaya/backend/gen/go/kaya/v1"
	"kayaos/kaya/backend/services/kyc"
	"kayaos/kaya/backend/services/payment"
)

func main() {
	port := getEnv("KAYA_API_PORT", "8080")

	grpcServer := grpc.NewServer(
	// TODO: interceptors (logging, auth, metrics)
	)

	// Register services
	kayapb.RegisterPaymentServiceServer(grpcServer, payment.NewService())
	kayapb.RegisterKYCServiceServer(grpcServer, kyc.NewService())

	// Wrap with gRPC-Web
	grpcWebServer := grpcweb.WrapServer(
		grpcServer,
		grpcweb.WithOriginFunc(func(origin string) bool {
			// TODO: tighten CORS to your frontends
			return true
		}),
	)

	// Single HTTP entrypoint for gRPC-Web + healthcheck
	handler := func(w http.ResponseWriter, r *http.Request) {
		if grpcWebServer.IsGrpcWebRequest(r) ||
			grpcWebServer.IsAcceptableGrpcCorsRequest(r) ||
			grpcWebServer.IsGrpcWebSocketRequest(r) {
			println("Received gRPC-Web request")
			grpcWebServer.ServeHTTP(w, r)
			return
		}

		if r.URL.Path == "/healthz" {
			w.WriteHeader(http.StatusOK)
			println("Received /healthz request, responded with status", http.StatusOK)
			_, _ = w.Write([]byte("ok"))
			return
		}

		http.NotFound(w, r)
	}

	log.Printf("Kaya API listening on :%s (gRPC-Web)", port)
	if err := http.ListenAndServe(":"+port, http.HandlerFunc(handler)); err != nil {
		log.Fatalf("failed to start server: %v", err)
	}
}

func getEnv(key, def string) string {
	if v := os.Getenv(key); v != "" {
		return v
	}
	return def
}
