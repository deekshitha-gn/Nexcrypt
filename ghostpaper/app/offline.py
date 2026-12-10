import json
import hashlib


MAX_PAYLOAD_SIZE = 200


def create_offline_payload(
    centre_id: str,
    paper_hash: str,
    release_time: str,
) -> bytes:
    """Create a compact offline verification payload."""

    payload = {
        "c": centre_id,
        "h": paper_hash,
        "t": release_time,
    }

    encoded = json.dumps(
        payload,
        separators=(",", ":")
    ).encode("utf-8")

    if len(encoded) > MAX_PAYLOAD_SIZE:
        raise ValueError("Offline payload exceeds 200 bytes")

    return encoded


def verify_offline_payload(payload: bytes) -> bool:
    """Check payload size and required fields."""

    if len(payload) > MAX_PAYLOAD_SIZE:
        return False

    try:
        data = json.loads(payload.decode("utf-8"))

        return all(
            key in data
            for key in ("c", "h", "t")
        )

    except (ValueError, UnicodeDecodeError):
        return False