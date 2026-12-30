const ALLOWED_OPTIONS = ['store', 'db_path', 'tenant_id', 'user_id'];

export default class LongMemoryProvider {
    constructor(options = {}) {
        this.options = options;
        this.memory = null;
    }

    async connect() {
        if (!this.memory) {
            // eslint-disable-next-line import/no-extraneous-dependencies, import/no-unresolved
            const { createMemory } = await import('longmemory');
            const config = {};
            for (const key of ALLOWED_OPTIONS) {
                if (typeof this.options[key] !== 'undefined') {
                    config[key] = this.options[key];
                }
            }
            this.memory = await createMemory(config);
        }
        return this.memory;
    }

    async ingest(input) {
        const memory = await this.connect();
        return memory.ingest(input);
    }

    async recall(input) {
        const memory = await this.connect();
        return memory.recall(input);
    }

    async close() {
        if (!this.memory) {
            return;
        }
        const { memory } = this;
        this.memory = null;
        await memory.close();
    }
}
