import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { event_name, event_data } = body;

        // Mock tracking implementation
        // In production this would send to GA4 / Meta Pixel / Database

        console.log(`[Tracking] Event: ${event_name}`, event_data);

        return NextResponse.json({
            success: true,
        });
    } catch (error) {
        console.error('Error tracking event:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
