<template>
  <div style="position: relative">
    <div class="circle" @click="toggleSelectBg" :class="select__bg ? 'bg-active' : ''">
      <img src="../../assets/images/form/tik.png" :class="select__bg" width="14" />
    </div>
  </div>
</template>

<script setup>
const emit = defineEmits(['updateCurrentView'])

const select__bg = ref(false);
const props = defineProps({
  getCheckState: Function
});
const toggleSelectBg = () => {
  select__bg.value = !select__bg.value;
  emit('isChecked', select__bg.value)
};

onMounted(async () => {
  select__bg.value = props.getCheckState();
})

</script>

<style scoped>
.circle {
  width: 1.8rem;
  height: 1.8rem;
  border-radius: 50%;
  border: 1px solid #002478;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
}

.bg-active {
  background-color: #002478 !important;
  padding: 0.1rem;
}
</style>
