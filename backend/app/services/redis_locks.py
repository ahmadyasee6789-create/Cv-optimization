"""Token-safe Redis lock operations."""
import secrets

from app.database.redis import redis_client

_COMPARE_AND_DELETE = """
if redis.call('get', KEYS[1]) == ARGV[1] then
    return redis.call('del', KEYS[1])
end
return 0
"""


def acquire_lock(key: str, ttl_seconds: int = 300) -> str | None:
    token = secrets.token_urlsafe(24)
    return token if redis_client.set(key, token, nx=True, ex=ttl_seconds) else None


def release_lock(key: str, token: str) -> bool:
    return bool(redis_client.eval(_COMPARE_AND_DELETE, 1, key, token))
