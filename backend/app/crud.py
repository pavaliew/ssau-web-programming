from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from models import Message, User


class UserCRUD:
    @staticmethod
    async def get_by_username(session: AsyncSession, username: str) -> User | None:
        stmt = select(User).where(User.username == username)
        result = await session.execute(stmt)
        return result.scalar_one_or_none()

    @staticmethod
    async def get_by_id(session: AsyncSession, user_id: int) -> User | None:
        stmt = select(User).where(User.id == user_id)
        result = await session.execute(stmt)
        return result.scalar_one_or_none()

    @staticmethod
    async def create(
        session: AsyncSession,
        username: str,
        password_hash: str,
    ) -> User:
        user = User(username=username, password_hash=password_hash)
        session.add(user)
        await session.commit()
        await session.refresh(user)
        return user


class MessageCRUD:
    @staticmethod
    async def get_all(
        session: AsyncSession,
        limit: int = 50,
        offset: int = 0,
    ) -> list[Message]:
        stmt = (
            select(Message)
            .options(selectinload(Message.author))
            .order_by(Message.created_at.desc())
            .limit(limit)
            .offset(offset)
        )
        result = await session.execute(stmt)
        return list(result.scalars().all())

    @staticmethod
    async def get_by_id(session: AsyncSession, message_id: int) -> Message | None:
        stmt = (
            select(Message)
            .options(selectinload(Message.author))
            .where(Message.id == message_id)
        )
        result = await session.execute(stmt)
        return result.scalar_one_or_none()

    @staticmethod
    async def create(
        session: AsyncSession,
        content: str,
        user_id: int,
    ) -> Message:
        message = Message(content=content, user_id=user_id)
        session.add(message)
        await session.commit()
        return await MessageCRUD.get_by_id(session, message.id)

    @staticmethod
    async def update(
        session: AsyncSession,
        message: Message,
        content: str,
    ) -> Message:
        message.content = content
        await session.commit()
        return await MessageCRUD.get_by_id(session, message.id)

    @staticmethod
    async def delete(session: AsyncSession, message: Message) -> None:
        await session.delete(message)
        await session.commit()