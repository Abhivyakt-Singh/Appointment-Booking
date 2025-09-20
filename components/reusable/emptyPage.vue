<template>
    <div>
        <div class="text-center">
            <img style="height: 9rem;" :src="image" />
        </div>
        <div>
            <h2 class="blue-font text-center">{{ text }}</h2>
            <p class="text-center">{{ subText }}</p>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    image: { type: String },
    text: { type: String },
    subText: { type: String },
});
</script>