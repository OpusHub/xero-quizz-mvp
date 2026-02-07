import { TestVersion } from '@/types';

// In a real application, this would be stored in a database or Redis to ensure 
// even distribution across all users. For MVP, we use a simple in-memory counter 
// or random assignment if server restarts.

// We can stick to simple random for MVP to avoid complexity if persistence is not set up.
// Or usage interval rotation based on time.

let globalCounter = 0;
const VERSIONS: TestVersion[] = ['A', 'B', 'C', 'D'];

export function getNextVersion(): TestVersion {
    // Simple Round Robin
    const version = VERSIONS[globalCounter % 4];
    globalCounter++;
    return version;
}
