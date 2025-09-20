<template>
  <div class="alert-container" :class="{ 'active': selectedVal.activeToast }">
    <div class="alert-btn d-flex custom-alert" :style="`background-color:${selectedVal.color}`">
      <client-only>
        <Vue3Lottie :animationLink="selectedVal.url" :height="60" :width="60" :loop="true" />
      </client-only>
      <p class="alert-text">{{ selectedVal.message }}</p>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  activeToast: { type: Boolean, required: true },
  message: { type: String, required: true },
  type: { type: String, required: false },
});

const values = ref([
  { type: 0, color: 'green', url: 'https://lottie.host/70eff781-6238-47d3-9960-8fded418fc2c/T5mbvpoROu.json' },
  { type: 1, color: 'red', url: 'https://lottie.host/82af67ad-4641-4859-a0f2-4e052bec0c0b/VIZ4xv9Gqt.json' }
]);

const selectedVal = ref({
  activeToast: false,
  message: 'This is sample message',
  color: 'red',
  url: 'https://lottie.host/82af67ad-4641-4859-a0f2-4e052bec0c0b/VIZ4xv9Gqt.json'
});

watch(() => props.activeToast, (newVal, oldVal) => {
  if (newVal) {
    selectedVal.value.activeToast = true;
    if (props.type == 0) {
      selectedVal.value.color = values.value[0].color;
      selectedVal.value.url = values.value[0].url;
    } else {
      selectedVal.value.color = values.value[1].color;
      selectedVal.value.url = values.value[1].url;
    }
    selectedVal.value.message = props.message
  } else {
    selectedVal.value = {
      activeToast: false,
      message: 'This is sample message',
      color: 'red',
      url: 'https://lottie.host/82af67ad-4641-4859-a0f2-4e052bec0c0b/VIZ4xv9Gqt.json'
    };
  }
});
</script>

<style scoped>
.alert-container {
  position: fixed;
  top: -100%;
  left: 0;
  right: 0;
  justify-content: center;
  display: flex;
  padding: 1rem;
  z-index: 999;
  transition: top 1s ease-in-out;
}

.alert-container.active {
  top: 0rem;
  justify-content: center;
}

.custom-alert {
  width: 30%;
  background-color: #69db7c;
  color: white;
  padding: 0.5rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

.alert-btn {
  background: #69db7c;
  border-radius: 0.5rem;
  display: flex;
  align-items: center;
}

.alert-text {
  font-size: 1.4rem;
  font-weight: 500;
  color: white;
  text-align: center;
}
</style>