<script setup>
defineProps({
  messages: { type: Array, required: true },
  currentUser: { type: Object, default: null },
  loading: { type: Boolean, default: false },
});

defineEmits(["delete"]);

function formatDate(isoString) {
  return new Intl.DateTimeFormat("ru-RU", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(isoString));
}
</script>

<template>
  <section class="message-list">
    <h2 class="message-list__title h5 mb-3">
      Записи гостей ({{ messages.length }})
    </h2>

    <div v-if="loading" class="text-muted">Загрузка сообщений...</div>

    <div v-else-if="messages.length === 0" class="alert alert-secondary">
      В гостевой книге пока нет записей. Будьте первым!
    </div>

    <div v-else class="message-list__items d-flex flex-column gap-3">
      <article
        v-for="msg in messages"
        :key="msg.id"
        class="message-card card shadow-sm"
      >
        <div class="message-card__body card-body">
          <header class="message-card__header d-flex justify-content-between align-items-center mb-2">
            <span class="message-card__author fw-semibold text-primary">
              {{ msg.author.username }}
            </span>
            <div class="d-flex align-items-center gap-2">
              <time class="message-card__date text-muted small">
                {{ formatDate(msg.created_at) }}
              </time>
              <button
                v-if="currentUser && currentUser.id === msg.user_id"
                type="button"
                class="message-card__delete btn btn-outline-danger btn-sm py-0 px-2"
                @click="$emit('delete', msg.id)"
              >
                Удалить
              </button>
            </div>
          </header>
          <p class="message-card__content card-text mb-0">
            {{ msg.content }}
          </p>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.message-card__content {
  white-space: pre-wrap;
  word-break: break-word;
}
</style>