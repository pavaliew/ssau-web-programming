async def register_and_login(client, username: str, password: str = "secret123") -> dict:
    reg_resp = await client.post(
        "/auth/register",
        json={"username": username, "password": password},
    )
    assert reg_resp.status_code == 201

    login_resp = await client.post(
        "/auth/login",
        data={"username": username, "password": password},
    )
    assert login_resp.status_code == 200
    return login_resp.json()


async def test_register_and_duplicate(client):
    resp1 = await client.post(
        "/auth/register",
        json={"username": "alice", "password": "password123"},
    )
    assert resp1.status_code == 201
    assert resp1.json()["username"] == "alice"

    resp2 = await client.post(
        "/auth/register",
        json={"username": "alice", "password": "password123"},
    )
    assert resp2.status_code == 400


async def test_login_me_and_refresh(client):
    tokens = await register_and_login(client, "bob")
    headers = {"Authorization": f"Bearer {tokens['access_token']}"}

    me_resp = await client.get("/auth/me", headers=headers)
    assert me_resp.status_code == 200
    assert me_resp.json()["username"] == "bob"

    refresh_resp = await client.post(
        "/auth/refresh",
        json={"refresh_token": tokens["refresh_token"]},
    )
    assert refresh_resp.status_code == 200
    assert "access_token" in refresh_resp.json()


async def test_login_wrong_password(client):
    await client.post(
        "/auth/register",
        json={"username": "charlie", "password": "correct_password"},
    )
    resp = await client.post(
        "/auth/login",
        data={"username": "charlie", "password": "wrong_password"},
    )
    assert resp.status_code == 401


async def test_messages_public_read_and_auth_create(client):
    # Незарегистрированный пользователь может читать сообщения
    list_resp = await client.get("/messages")
    assert list_resp.status_code == 200
    assert list_resp.json() == []

    # Незарегистрированный пользователь не может публиковать
    unauth_create = await client.post("/messages", json={"content": "Привет!"})
    assert unauth_create.status_code == 401

    # Авторизованный пользователь публикует сообщение
    tokens = await register_and_login(client, "pavel")
    headers = {"Authorization": f"Bearer {tokens['access_token']}"}

    create_resp = await client.post(
        "/messages",
        json={"content": "Первая запись в гостевой книге"},
        headers=headers,
    )
    assert create_resp.status_code == 201
    data = create_resp.json()
    assert data["content"] == "Первая запись в гостевой книге"
    assert data["author"]["username"] == "pavel"
    assert "created_at" in data

    # Сообщение видно в публичном списке
    list_after = await client.get("/messages")
    assert len(list_after.json()) == 1


async def test_delete_own_and_foreign_message(client):
    alice_tokens = await register_and_login(client, "alice")
    bob_tokens = await register_and_login(client, "bob")

    alice_headers = {"Authorization": f"Bearer {alice_tokens['access_token']}"}
    bob_headers = {"Authorization": f"Bearer {bob_tokens['access_token']}"}

    create_resp = await client.post(
        "/messages",
        json={"content": "Сообщение Алисы"},
        headers=alice_headers,
    )
    msg_id = create_resp.json()["id"]

    # Боб не может удалить сообщение Алисы
    forbidden_resp = await client.delete(f"/messages/{msg_id}", headers=bob_headers)
    assert forbidden_resp.status_code == 403

    # Алиса может удалить своё сообщение
    delete_resp = await client.delete(f"/messages/{msg_id}", headers=alice_headers)
    assert delete_resp.status_code == 204