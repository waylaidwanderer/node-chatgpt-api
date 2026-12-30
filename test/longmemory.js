import test from 'node:test';
import assert from 'node:assert/strict';
import LongMemoryProvider from '../src/LongMemoryProvider.js';

test('LongMemoryProvider ingests, recalls, and closes in-memory', async () => {
    const provider = new LongMemoryProvider({ user_id: 'alice' });
    try {
        await provider.connect();
        await provider.ingest({ user_id: 'alice', text: 'I prefer TypeScript' });
        const result = await provider.recall({ text: 'What language?', mode: 'strict' });
        assert.ok(result !== undefined);
    } finally {
        await provider.close();
    }
});
