<template>
    <div class="header-container">
        <div />
        <h5 class="header-text">{{ title }}</h5>
        <div @click="childClick" class="cross" v-html="IClose" />
    </div>
</template>

<script setup>
import { IClose } from '~/assets/svg/svgs';

const props = defineProps({
    title: { type: String, required: true },
});
const emit = defineEmits(['update-child'])
function childClick() {
    emit('update-child', 'calender')
}
</script>

<style scoped>
.header-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1rem;
    position: sticky;
    top: 0;
    left: 0;
    right: 0;
    z-index: 111;
    background: #fff;
}

.header-text {
    font-size: 1.5rem;
    color: #002478;
}

.cross {
    display: flex;
    align-items: center;
    justify-content: center;
}
</style>