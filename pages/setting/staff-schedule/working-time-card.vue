<template>
    <div class="working-hour-card" style="margin-left:.5rem" :style="`background-color:${bgColor}`">
        <div class="working-hour-time" :style="`color:${textColor}`">
            <p>10:00 am</p>
            <p>08:00 pm</p>
            <p>8Hrs</p>
        </div>
        <v-icon @click="handleEmit" class="pencil-icon-" icon="mdi-pencil" size="18" :color="textColor" />
    </div>
</template>

<script setup>
const emit = defineEmits(['current-view'])

const props = defineProps({
    bgColor: { type: String },
    textColor: { type: String },
})

const handleEmit = () => {
    emit('current-view', 'edit-shift');
}
</script>

<style scoped src="./style.css" />