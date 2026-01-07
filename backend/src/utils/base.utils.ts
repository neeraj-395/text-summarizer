import { IncomingMessage } from "node:http";

export const DATA_LIMIT = 10 * 1024 * 1024; // 10MB data limit

export function bufferParser(data_limit: number) {
    return (_: any, payload: IncomingMessage, done: any) => {
        let total_length = 0;
        const chunks: Buffer[] = [];

        payload.on('data', chunk => {
            total_length += chunk.length;
            if(total_length > data_limit) {
                payload.destroy();
                return done(new Error('File too larger (10MB limit)'));
            }   chunks.push(chunk);
        });

        payload.on('end', () => done(null, Buffer.concat(chunks)));
        payload.on('error', done);
    }
};