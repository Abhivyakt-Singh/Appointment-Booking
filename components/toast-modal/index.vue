<template>
  <Teleport to="body">
    <Transition name="toast">
      <div v-if="toastStore.toasts.length" class="toaster__wrapper">
        <TransitionGroup name="toast" tag="ul">
          <li v-for="toast in toastStore.toasts" :class="['toaster__inner', toast.status]" :key="toast.text">
            <client-only>
              <Vue3Lottie :animationLink="toastIconMap[toast.status]" :height="40" :width="40" :loop="true" />
            </client-only>
            <div>
              <div class="toaster__inner-text">{{ toast.text }}</div>
            </div>
          </li>
        </TransitionGroup>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { useToasterStore } from "@/store/toaster";

const toastStore = useToasterStore();
const toastIconMap = ref({
  error:
    "https://lottie.host/82af67ad-4641-4859-a0f2-4e052bec0c0b/VIZ4xv9Gqt.json",
  warning:
    "https://lottie.host/82af67ad-4641-4859-a0f2-4e052bec0c0b/VIZ4xv9Gqt.json",
  success:
    "https://lottie.host/70eff781-6238-47d3-9960-8fded418fc2c/T5mbvpoROu.json",
});
</script>

<style scoped>
.toast-enter-from,
.toast-leave-to {
  transform: translateY(-100%);
  opacity: 0;
}

.toast-enter-active,
.toast-leave-active {
  transition: 0.25s ease all;
}

.toaster__wrapper {
  position: fixed;
  top: 2%;
  left: 0;
  width: 100vw;
  margin: 0 auto;
  z-index: 99999999999 !important;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 0 6rem !important;
  border-radius: .8rem !important;
}

.toaster__inner {
  --color: black;
  display: flex;
  align-items: center;
  gap: 1rem;
  border-radius: 0.3rem;
  border: 1px solid transparent;
  background-color: var(--color);
  padding: 1rem;
  border-color: var(--color);
  color: white;
  margin-bottom: 0.5rem;
  padding: 1rem 6rem !important;
}

.toaster__inner svg {
  fill: var(--color);
  stroke: var(--color);
}

.toaster__inner.success {
  border: .1rem solid #1BAA0F;
  background-color: #E6FCE4;
  color: #1BAA0F;
}

.toaster__inner.warning {
  --color: orange;
}

.toaster__inner.error {
  border: .1rem solid #FF0000;
  background-color: #FFE7E7;
  color: #FF0000;
}

.toaster__inner-icon {
  width: 2rem;
  aspect-ratio: 1/1;
}

.toaster__inner-text {
  font-size: 1.8rem;
}

@media (max-width:950px) {
  .toaster__wrapper {
    left: 0;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .toaster__wrapper {
    justify-content: space-between;
    flex: 1;
    width: 100%;
    padding: 0 !important;
  }

  .toaster__inner {
    padding: 1rem 5rem !important;
    width: 100% !important;
    flex: 1 !important;
  }

  .toaster__inner-text {
    font-size: 1rem;
  }

}
</style>