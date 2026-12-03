<script setup>
import { onMounted, ref } from "vue";
import { api, tokenStorage } from "./api/client";
import NavbarHeader from "./components/NavbarHeader.vue";
import AuthCard from "./components/AuthCard.vue";
import MessageForm from "./components/MessageForm.vue";
import MessageList from "./components/MessageList.vue";

const user = ref(null);
const messages = ref([]);
const loadingMessages = ref(false);
const showAuth = ref(false);
const globalError = ref("");

async function loadMessages() {
  loadingMessages.value = true;
  globalError.value = "";
  try {
    messages.value = await api.getMessages();
  } catch (err) {
    globalError.value = err.message;
  } finally {
    loadingMessages.value = false;
  }
}

async function loadCurrentUser() {
  if (!tokenStorage.getAccess()) {
    user.value = null;
    return;
  }
  try {
    user.value = await api.getMe();
  } catch {
    tokenStorage.clear();
    user.value = null;
  }
}

async function handleAuthenticated() {
  showAuth.value = false;
  await loadCurrentUser();
}

function handleLogout() {
  tokenStorage.clear();
  user.value = null;
}

function handleMessageCreated(newMessage) {
  messages.value.unshift(newMessage);
}

async function handleDeleteMessage(id) {
  try {
    await api.deleteMessage(id);
    messages.value = messages.value.filter((m) => m.id !== id);
  } catch (err) {
    globalError.value = err.message;
  }
}

onMounted(async () => {
  await Promise.all([loadCurrentUser(), loadMessages()]);
});
</script>

<template>
  <div class="guestbook bg-light min-vh-100">
    <NavbarHeader
      :user="user"
      @logout="handleLogout"
      @toggle-auth="showAuth = !showAuth"
    />

    <main class="guestbook__main container py-4">
      <div class="row justify-content-center">
        <div class="col-12 col-md-9 col-lg-7">
          <div v-if="globalError" class="alert alert-danger">
            {{ globalError }}
          </div>

          <AuthCard
            v-if="showAuth && !user"
            @authenticated="handleAuthenticated"
            @close="showAuth = false"
          />

          <MessageForm v-if="user" @created="handleMessageCreated" />

          <div v-else-if="!showAuth" class="alert alert-info d-flex justify-content-between align-items-center">
            <span>Чтобы добавить запись, войдите или зарегистрируйтесь.</span>
            <button type="button" class="btn btn-primary btn-sm" @click="showAuth = true">
              Войти
            </button>
          </div>

          <MessageList
            :messages="messages"
            :current-user="user"
            :loading="loadingMessages"
            @delete="handleDeleteMessage"
          />
        </div>
      </div>
    </main>
  </div>
</template>