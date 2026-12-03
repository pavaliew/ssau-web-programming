<script setup>
import { ref } from "vue";
import { api } from "../api/client";

const emit = defineEmits(["authenticated", "close"]);

const mode = ref("login"); // "login" | "register"
const username = ref("");
const password = ref("");
const error = ref("");
const loading = ref(false);

async function handleSubmit() {
  error.value = "";
  loading.value = true;
  try {
    if (mode.value === "register") {
      await api.register(username.value.trim(), password.value);
    }
    await api.login(username.value.trim(), password.value);
    emit("authenticated");
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <section class="auth-card card shadow-sm mb-4">
    <div class="auth-card__body card-body">
      <div class="auth-card__header d-flex justify-content-between align-items-center mb-3">
        <ul class="auth-card__tabs nav nav-pills">
          <li class="nav-item">
            <button
              type="button"
              class="auth-card__tab nav-link"
              :class="{ active: mode === 'login' }"
              @click="mode = 'login'; error = ''"
            >
              Вход
            </button>
          </li>
          <li class="nav-item">
            <button
              type="button"
              class="auth-card__tab nav-link"
              :class="{ active: mode === 'register' }"
              @click="mode = 'register'; error = ''"
            >
              Регистрация
            </button>
          </li>
        </ul>
        <button type="button" class="btn-close" aria-label="Закрыть" @click="$emit('close')" />
      </div>

      <div v-if="error" class="auth-card__error alert alert-danger py-2">
        {{ error }}
      </div>

      <form class="auth-card__form" @submit.prevent="handleSubmit">
        <div class="mb-3">
          <label class="form-label" for="auth-username">Логин</label>
          <input
            id="auth-username"
            v-model="username"
            type="text"
            class="form-control"
            minlength="3"
            maxlength="50"
            required
          />
        </div>

        <div class="mb-3">
          <label class="form-label" for="auth-password">Пароль</label>
          <input
            id="auth-password"
            v-model="password"
            type="password"
            class="form-control"
            minlength="6"
            required
          />
        </div>

        <button
          type="submit"
          class="auth-card__submit btn btn-primary w-100"
          :disabled="loading"
        >
          {{ loading ? "Отправка..." : mode === "login" ? "Войти" : "Зарегистрироваться" }}
        </button>
      </form>
    </div>
  </section>
</template>