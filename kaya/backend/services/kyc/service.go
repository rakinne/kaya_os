package kyc

import (
	"context"

	kayapb "kayaos/kaya/backend/gen/go/kaya/v1"
)

type Service struct {
	kayapb.UnimplementedKYCServiceServer
	// db, logger, etc. to be added
}

func NewService() *Service {
	return &Service{}
}

func (s *Service) CheckEligibility(
	ctx context.Context,
	req *kayapb.CheckEligibilityRequest,
) (*kayapb.CheckEligibilityResponse, error) {
	// TODO: implement KYC eligibility checks
	return &kayapb.CheckEligibilityResponse{
		Eligible: true,
	}, nil
}
