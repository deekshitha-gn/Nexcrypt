import json
from datetime import datetime, timezone
from pathlib import Path


AUDIT_FILE = Path(__file__).resolve().parent / "audit_log.json"


def log_event(event_type, actor, details):
    """Record an approval, access or verification event."""

    event = {
        "event_type": event_type,
        "actor": actor,
        "details": details,
        "timestamp": datetime.now(timezone.utc).isoformat()
    }

    if AUDIT_FILE.exists():
        with open(AUDIT_FILE, "r", encoding="utf-8") as file:
            events = json.load(file)
    else:
        events = []

    events.append(event)

    with open(AUDIT_FILE, "w", encoding="utf-8") as file:
        json.dump(events, file, indent=4)

    return event


def read_audit_logs():
    """Read all recorded audit events."""

    if not AUDIT_FILE.exists():
        return []

    with open(AUDIT_FILE, "r", encoding="utf-8") as file:
        return json.load(file)