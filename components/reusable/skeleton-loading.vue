<template>
    <div class="skeleton-loader">
        <div :style="customStyles" class="skeleton-avatar" />
    </div>
</template>

<script>
export default ({
    props: {
        customStyles: { type: Object, required: true }
    }
});
</script>

<style scoped>
.skeleton-loader {
    background-color: #f8f8f8;
    position: relative;
}

.skeleton-loader::before {
    content: "";
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(to right, transparent 0%, #f8f8f8 50%, transparent 100%);
    animation: skeleton-loading 2s linear infinite;
}

.skeleton-avatar {
    background-color: #ddd;
}

.skeleton-actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    width: 100%;
}


@keyframes skeleton-loading {
    0% {
        left: -100%;
    }

    100% {
        left: 100%;
    }
}
</style>