package payment

import (
	"context"

	kayapb "kayaos/kaya/backend/gen/go/kaya/v1"
)

type Service struct {
	kayapb.UnimplementedPaymentServiceServer
	// db, logger, xrplClient, pubsub, etc. to be added
}

func NewService() *Service {
	return &Service{}
}

func (s *Service) CreatePayment(
	ctx context.Context,
	req *kayapb.CreatePaymentRequest,
) (*kayapb.CreatePaymentResponse, error) {
	// TODO:
	// - validate request (merchant/terminal exist)
	// - check eligibility (call KycService if needed)
	// - insert into payments in DB
	// - generate QR payload
	id := "TODO-uuid" // placeholder

	payment := &kayapb.Payment{
		Id:     id,
		Status: kayapb.PaymentStatus_PENDING,
		Amount: req.Amount,
	}

	return &kayapb.CreatePaymentResponse{
		Payment:   payment,
		QrPayload: "kaya://payment/" + id,
	}, nil
}

func (s *Service) GetPayment(
	ctx context.Context,
	req *kayapb.GetPaymentRequest,
) (*kayapb.GetPaymentResponse, error) {
	// TODO: load from DB and map fields
	return &kayapb.GetPaymentResponse{
		Payment: &kayapb.Payment{
			Id:     "TODO-uuid",
			Status: kayapb.PaymentStatus_PENDING,
		},
	}, nil
}
