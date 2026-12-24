
from fastapi import Depends, HTTPException, status

from app.models import User
from app.routers.auth import get_current_user


def require_admin(
    current_user: User = Depends(get_current_user),
):
    """
    Allow access only to Admin users.
    """
    if current_user.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Admin access required",
        )

    return current_user


def require_member(
    current_user: User = Depends(get_current_user),
):
    """
    Allow access to both Admin and Member users.
    """
    if current_user.role not in ["admin", "member"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied",
        )

    return current_user
