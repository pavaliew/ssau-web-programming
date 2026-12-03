<script setup>
import { ref } from "vue";
import { api } from "../api/client";

const emit = defineEmits(["created"]);

const content = ref("");
const error = ref("");
const loading = ref(false);

async function submitMessage() {
  if (!content.value.trim()) return;
  error.value = "";
  loading.value = true;
  try {
    const created = await api.createMessage(content.value.trim());
    content.value = "";
    emit("created", created);
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <section class="message-form card shadow-sm mb-4">
    <div class="message-form__body card-body">
      <h2 class="message-form__title h5 mb-3">Оставить запись</h2>

      <div v-if="error" class="alert alert-danger py-2">{{ error }}</div>

      <form @submit.prevent="submitMessage">
        <div class="mb-3">
          <textarea
            v-model="content"
            class="message-form__input form-control"
            rows="3"
            maxlength="2000"
            placeholder="Напишите сообщение в гостевую книгу..."
            required
          />
        </div>
        <button
          type="submit"
          class="message-form__submit btn btn-success"
          :disabled="loading || !content.trim()"
        >
          {{ loading ? "Публикация..." : "Опубликовать" }}
        </button>
      </form>
    </div>
  </section>
</template>