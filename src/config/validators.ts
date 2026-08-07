function requireEnv(name: string): string {
    const value = process.env[name];

    if (!value) {
        throw new Error(`Missing required environment variable: ${name}`);
    }

    return value;
}

function requireNumber(name: string): number {
    const value = requireEnv(name);

    const parsed = Number(value);

    if (Number.isNaN(parsed)) {
        throw new Error(`${name} must be a valid number`);
    }

    return parsed;
}

export {
    requireEnv,
    requireNumber
};