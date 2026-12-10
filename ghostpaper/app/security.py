import hashlib
import hmac


def generate_paper_hash(paper_content: bytes) -> str:
    """Generate SHA-256 hash of an examination paper."""
    return hashlib.sha256(paper_content).hexdigest()


def verify_paper_integrity(
    paper_content: bytes,
    original_hash: str
) -> bool:
    """Check whether the examination paper was modified."""
    current_hash = generate_paper_hash(paper_content)
    return hmac.compare_digest(current_hash, original_hash)