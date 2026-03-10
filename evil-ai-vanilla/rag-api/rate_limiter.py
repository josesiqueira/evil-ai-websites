"""Redis-based rate limiting for the chat endpoint.

Limits each IP address to a configurable number of messages
within a sliding time window.
"""

from __future__ import annotations

import logging
import time

import config

logger = logging.getLogger(__name__)

_redis_client = None
_redis_unavailable = False


def _get_redis():
    """Lazy-initialise the Redis connection."""
    global _redis_client, _redis_unavailable
    if _redis_unavailable:
        return None
    if _redis_client is not None:
        return _redis_client
    try:
        import redis

        _redis_client = redis.from_url(
            config.REDIS_URL,
            decode_responses=True,
            socket_connect_timeout=2,
            socket_timeout=2,
        )
        # Verify connectivity
        _redis_client.ping()
        logger.info("Redis connected at %s", config.REDIS_URL)
        return _redis_client
    except Exception as exc:
        logger.warning("Redis unavailable (%s) -- rate limiting disabled", exc)
        _redis_unavailable = True
        return None


def check_rate_limit(ip_address: str) -> tuple[bool, int]:
    """Check whether *ip_address* is within the rate limit.

    Returns
    -------
    (allowed, remaining)
        *allowed* is ``True`` if the request should proceed.
        *remaining* is the number of messages left in the current window.
    """
    r = _get_redis()
    if r is None:
        # Redis unavailable -- allow all requests (graceful degradation)
        return True, config.RATE_LIMIT_MESSAGES

    key = f"ratelimit:{ip_address}"
    window = config.RATE_LIMIT_WINDOW_SECONDS
    max_msgs = config.RATE_LIMIT_MESSAGES
    now = time.time()

    try:
        pipe = r.pipeline()
        # Remove entries outside the window
        pipe.zremrangebyscore(key, 0, now - window)
        # Count entries in the current window
        pipe.zcard(key)
        # Add the current request timestamp
        pipe.zadd(key, {str(now): now})
        # Set expiry on the key
        pipe.expire(key, window)
        results = pipe.execute()

        current_count = results[1]  # zcard result

        if current_count >= max_msgs:
            # Over limit -- remove the entry we just added
            r.zrem(key, str(now))
            return False, 0

        remaining = max_msgs - current_count - 1
        return True, max(remaining, 0)

    except Exception as exc:
        logger.warning("Rate limit check failed: %s -- allowing request", exc)
        return True, max_msgs
