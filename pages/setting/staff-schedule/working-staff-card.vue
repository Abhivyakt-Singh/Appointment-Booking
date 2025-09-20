<template>
    <div class="working-hour-card" style="z-index:1" :style="`background-color:${bgColor}`">
        <div class="working-hour-time" :style="`color:${textColor}`">
            <p class="working-hour-name" :style="`color:${textColor}`">Business Hours</p>
            <p>W 45h</p>
            <p>W 204H</p>
        </div>
        <v-icon @click="handleEmit" icon="mdi-pencil" size="18" :color="textColor" />
    </div>
</template>

<script setup>
const emit = defineEmits(['current-view']);

const props = defineProps({
    bgColor: { type: String },
    textColor: { type: String },
})

const handleEmit = () => {
    emit('current-view', 'edit-hour');
}
</script>

<style scoped src="./style.css" />