from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.ext.asyncio import AsyncSession

from crud import MessageCRUD
from database import get_async_session
from dependencies import get_current_user
from models import User
from schemas import MessageCreate, MessageRead

router = APIRouter(prefix="/messages", tags=["Messages"])


@router.get("", response_model=list[MessageRead])
async def list_messages(
    limit: int = Query(50, ge=1, le=200),
    offset: int = Query(0, ge=0),
    session: AsyncSession = Depends(get_async_session),
):
    """Публичный просмотр всех сообщений (для всех пользователей)."""
    return await MessageCRUD.get_all(session, limit=limit, offset=offset)


@router.post("", response_model=MessageRead, status_code=status.HTTP_201_CREATED)
async def create_message(
    data: MessageCreate,
    current_user: User = Depends(get_current_user),
    session: AsyncSession = Depends(get_async_session),
):
    """Добавление сообщения (только для авторизованных пользователей)."""
    return await MessageCRUD.create(session, data.content, current_user.id)


@router.delete("/{message_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_message(
    message_id: int,
    current_user: User = Depends(get_current_user),
    session: AsyncSession = Depends(get_async_session),
):
    """Удаление своего сообщения."""
    message = await MessageCRUD.get_by_id(session, message_id)
    if not message:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Сообщение не найдено")
    if message.user_id != current_user.id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Можно удалять только свои сообщения")

    await MessageCRUD.delete(session, message)