<script setup>
defineProps({
  user: { type: Object, default: null },
});
defineEmits(["logout", "toggle-auth"]);
</script>

<template>
  <header class="site-header navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
    <div class="container">
      <span class="site-header__brand navbar-brand fw-semibold">Гостевая книга</span>

      <div class="site-header__actions d-flex align-items-center gap-3">
        <template v-if="user">
          <span class="site-header__user text-light small">
            Вы вошли как <strong>{{ user.username }}</strong>
          </span>
          <button
            type="button"
            class="site-header__btn btn btn-outline-light btn-sm"
            @click="$emit('logout')"
          >
            Выйти
          </button>
        </template>
        <button
          v-else
          type="button"
          class="site-header__btn btn btn-primary btn-sm"
          @click="$emit('toggle-auth')"
        >
          Войти / Регистрация
        </button>
      </div>
    </div>
  </header>
</template>