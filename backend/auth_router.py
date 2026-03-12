from fastapi import APIRouter
from pydantic import BaseModel

from db import check_user

router = APIRouter()


class LoginRequest(BaseModel):
    username: str
    password: str


@router.post("/login")
def login_user(req: LoginRequest):

    user = check_user(req.username, req.password)

    if user:
        return {"success": True}

    return {
        "success": False,
        "message": "Invalid username or password"
    }