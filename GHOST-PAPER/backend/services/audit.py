from sqlalchemy.ext.asyncio import AsyncSession

from database.models import AuditLog


async def log_action(
    db: AsyncSession,
    user_id: int | None,
    action: str
):
    audit_entry = AuditLog(
        user_id=user_id,
        action=action
    )

    db.add(audit_entry)
    await db.flush()

    return audit_entry