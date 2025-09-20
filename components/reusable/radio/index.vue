<template>
    <div @click="handleCheck" class="radio-container" :class="props?.isChecked && 'active-staff-radio'">
        <v-icon icon="mdi-check" size="18" color="#fff" />
    </div>
</template>

<script setup>
const props = defineProps({
    isChecked: { type: Boolean }
});

const check = ref(props?.isChecked);
const handleCheck = () => check.value = !check.value;
</script>

<style scoped>
.radio-container {
    width: 1.8rem;
    height: 1.8rem;
    border: 0.1rem solid #002478;
    background-color: #fff;
    border-radius: 10rem;
    display: flex;
    align-items: center;
    justify-content: center;
}

.active-staff-radio {
    background-color: #002478 !important;
}
</style>