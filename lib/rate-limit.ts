import { Redis } from "@upstash/redis";

const memory = new Map<string, { count: number; resetAt: number }>();
const redis = process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
  ? new Redis({ url: process.env.UPSTASH_REDIS_REST_URL, token: process.env.UPSTASH_REDIS_REST_TOKEN })
  : null;

export async function rateLimit(key: string, limit = 20, windowSeconds = 60) {
  if (redis) {
    const bucket = `cyberguardnrc:rl:${key}`;
    const count = await redis.incr(bucket);
    if (count === 1) await redis.expire(bucket, windowSeconds);
    return { success: count <= limit, remaining: Math.max(0, limit - count) };
  }

  const now = Date.now();
  const current = memory.get(key);
  if (!current || current.resetAt <= now) {
    memory.set(key, { count: 1, resetAt: now + windowSeconds * 1000 });
    return { success: true, remaining: limit - 1 };
  }
  current.count += 1;
  return { success: current.count <= limit, remaining: Math.max(0, limit - current.count) };
}
