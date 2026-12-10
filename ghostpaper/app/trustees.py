import json
import base64

from cryptography.hazmat.primitives.asymmetric.ed25519 import (
    Ed25519PrivateKey,
    Ed25519PublicKey,
)
from cryptography.exceptions import InvalidSignature


TRUSTEE_IDS = ["T1", "T2", "T3", "T4", "T5"]
MIN_APPROVALS = 3


def create_trustee_keys():
    """Generate a public/private key pair for each trustee."""
    private_keys = {}
    public_keys = {}

    for trustee_id in TRUSTEE_IDS:
        private_key = Ed25519PrivateKey.generate()
        private_keys[trustee_id] = private_key
        public_keys[trustee_id] = private_key.public_key()

    return private_keys, public_keys


def approval_message(paper_hash, centre_id, release_at):
    """Create the exact data trustees are approving."""
    data = {
        "paper_hash": paper_hash,
        "centre_id": centre_id,
        "release_at": release_at,
    }

    return json.dumps(data, sort_keys=True).encode("utf-8")


def sign_approval(
    trustee_id,
    private_key,
    paper_hash,
    centre_id,
    release_at,
):
    """Create a digitally signed approval record."""

    if trustee_id not in TRUSTEE_IDS:
        raise ValueError("Unknown trustee")

    message = approval_message(
        paper_hash, centre_id, release_at
    )

    signature = private_key.sign(message)

    return {
        "trustee_id": trustee_id,
        "paper_hash": paper_hash,
        "centre_id": centre_id,
        "release_at": release_at,
        "signature": base64.b64encode(signature).decode("utf-8"),
    }


def verify_approval(
    record,
    public_keys,
    expected_hash,
    expected_centre,
    expected_release,
):
    """Verify one trustee's signed approval."""

    trustee_id = record.get("trustee_id")

    if trustee_id not in TRUSTEE_IDS:
        return False

    if trustee_id not in public_keys:
        return False

    if record.get("paper_hash") != expected_hash:
        return False

    if record.get("centre_id") != expected_centre:
        return False

    if record.get("release_at") != expected_release:
        return False

    try:
        signature = base64.b64decode(
            record["signature"], validate=True
        )

        message = approval_message(
            expected_hash,
            expected_centre,
            expected_release,
        )

        public_keys[trustee_id].verify(signature, message)
        return True

    except (InvalidSignature, ValueError, KeyError, TypeError):
        return False


def has_three_approvals(
    records,
    public_keys,
    expected_hash,
    expected_centre,
    expected_release,
):
    """Require at least 3 distinct valid trustee approvals."""

    valid_trustees = set()

    for record in records:
        if verify_approval(
            record,
            public_keys,
            expected_hash,
            expected_centre,
            expected_release,
        ):
            valid_trustees.add(record["trustee_id"])

    return len(valid_trustees) >= MIN_APPROVALS