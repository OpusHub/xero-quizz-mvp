import { NextResponse } from 'next/server';
import { WaitlistSubmission } from '@/types';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { is_vip, ...formData } = body;
        const data = formData as WaitlistSubmission;

        if (!data.email || !data.name || !data.whatsapp || !data.source) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        // Mock saving to database
        console.log(`[Waitlist Join] User: ${data.name} (${data.email}) joined waitlist via ${data.source}${is_vip ? ' (VIP)' : ''}`);

        // Mock position calculation
        const position = Math.floor(Math.random() * 400) + 100;

        // Mock VIP number (for Version D)
        const vip_number = is_vip ? Math.floor(Math.random() * 50) + 1 : undefined;

        return NextResponse.json({
            success: true,
            position,
            vip_number,
            message: 'Successfully joined waitlist',
        });
    } catch (error) {
        console.error('Error joining waitlist:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
