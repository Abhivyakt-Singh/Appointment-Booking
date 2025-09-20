<template>
    <div class="empty-box">
        <div class="text-center">
            <img :src="imgsrc || '../../assets/images/setting-icons/giftcard.png'" class="card-img" />
        </div>
        <div>
            <p class="text-center">{{ text }}</p>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    imgsrc: { type: String },
    text: { type: String },
});
</script>

<style scoped>
p {
    color: #566A7F99;
    font-size: 1.4rem;
    font-weight: 500;
    margin-top: 0.5rem;
}

.card-img {
    width: 3rem;
    height: 3rem;
}

.empty-box {
    margin-top: 6rem;
}

@media (max-width:950px) {
    .empty-box {
        margin-top: 15rem;
    }
}
</style>