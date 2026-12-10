from datetime import datetime, timezone


def can_release_paper(
    release_time: str,
    centre_authorized: bool,
    trustee_approvals: int,
) -> bool:
    """Check whether a paper is eligible for release."""

    if not centre_authorized:
        return False

    if trustee_approvals < 3:
        return False

    scheduled_time = datetime.fromisoformat(
        release_time.replace("Z", "+00:00")
    )

    current_time = datetime.now(timezone.utc)

    return current_time >= scheduled_time