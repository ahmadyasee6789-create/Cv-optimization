import redis
from app.core.config import REDIS_HOST, REDIS_PORT

redis_client = redis.Redis(
    host=REDIS_HOST,
    port=REDIS_PORT,
    decode_responses=True
)

pubsub = redis_client.pubsub()

pubsub.subscribe("cv_analysis")

print("Waiting for messages...")

for message in pubsub.listen():
    print(message)
