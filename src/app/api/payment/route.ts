import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { submissionId, version } = body;

        // This is a mock payment implementation
        // In production this would interface with Mercado Pago

        const paymentLink = `https://mock-payment.com/checkout?ref=${submissionId}`;
        const mockPaymentId = `pay_${crypto.randomUUID().slice(0, 8)}`;

        console.log(`[Payment Create] Ver: ${version}, Sub: ${submissionId}`);

        return NextResponse.json({
            success: true,
            payment_url: paymentLink, // In real app, this is the MP init_point
            payment_id: mockPaymentId,
            // For MVP testing purposes, we can simulate instant approval by returning a flag
            // that the frontend can use to "simulate" a successful redirect
            mock_approved: true,
        });
    } catch (error) {
        console.error('Error creating payment:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
