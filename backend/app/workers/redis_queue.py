"""Crash-recoverable Redis list queue helpers used by both workers."""
from app.database.redis import redis_client


def claim(queue_key: str, processing_key: str, timeout: int = 30) -> str | None:
    return redis_client.blmove(queue_key, processing_key, timeout, "LEFT", "RIGHT")


def acknowledge(processing_key: str, payload: str) -> None:
    redis_client.lrem(processing_key, 1, payload)


def requeue_inflight(queue_key: str, processing_key: str) -> int:
    """Move unacknowledged work back after a worker restart.

    Run this only when starting a single worker for these queue keys; otherwise
    an active worker's item could be reclaimed by another process.
    """
    recovered = 0
    while redis_client.rpoplpush(processing_key, queue_key) is not None:
        recovered += 1
    return recovered
