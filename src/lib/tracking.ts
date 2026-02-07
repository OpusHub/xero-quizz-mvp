export function trackEvent(eventName: string, eventData?: Record<string, unknown>) {
    fetch('/api/tracking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            event_name: eventName,
            event_data: eventData,
        }),
    }).catch(err => console.error('Tracking error:', err));
}
