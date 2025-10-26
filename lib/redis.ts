import { Redis } from '@upstash/redis'

if (!process.env.UPSTASH_REDIS_REST_URL) {
  throw new Error('UPSTASH_REDIS_REST_URL is not defined')
}

if (!process.env.UPSTASH_REDIS_REST_TOKEN) {
  throw new Error('UPSTASH_REDIS_REST_TOKEN is not defined')
}

export const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL,
  token: process.env.UPSTASH_REDIS_REST_TOKEN,
})

export async function cacheGet<T>(key: string): Promise<T | null> {
  try {
    const data = await redis.get<T>(key)
    return data
  } catch (error) {
    console.error(`Redis GET error for key ${key}:`, error)
    return null
  }
}

export async function cacheSet<T>(
  key: string,
  value: T,
  expirationInSeconds: number = 3600
): Promise<void> {
  try {
    await redis.set(key, value, { ex: expirationInSeconds })
  } catch (error) {
    console.error(`Redis SET error for key ${key}:`, error)
  }
}

export async function cacheDel(key: string): Promise<void> {
  try {
    await redis.del(key)
  } catch (error) {
    console.error(`Redis DEL error for key ${key}:`, error)
  }
}

export async function cacheInvalidatePattern(pattern: string): Promise<void> {
  try {
    const keys = await redis.keys(pattern)
    if (keys.length > 0) {
      await Promise.all(keys.map((key) => redis.del(key)))
    }
  } catch (error) {
    console.error(`Redis invalidate pattern error for ${pattern}:`, error)
  }
}
