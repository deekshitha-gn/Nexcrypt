import hashlib
import hmac


def hash_credential(credential: str) -> str:
    return hashlib.sha256(
        credential.encode("utf-8")
    ).hexdigest()


def verify_centre_credential(
    centre_id: str,
    provided_credential: str,
    stored_credentials: dict,
) -> bool:

    if not centre_id or not provided_credential:
        return False

    stored_hash = stored_credentials.get(centre_id)

    if stored_hash is None:
        return False

    provided_hash = hash_credential(provided_credential)

    return hmac.compare_digest(
        provided_hash,
        stored_hash
    )