<template>
    <div class="bottom-sticky-btn-container">
        <div class="header-btn-container">
            <v-btn type="submit" :loading="isSubmiting" :disabled="isSubmiting" v-if="leftText" class="btn-border flex">
                <span class="btn-border-text">{{ leftText }}</span>
            </v-btn>
            <v-btn :loading="isSubmiting" :disabled="isSubmiting" type="submit" v-if="rightText"
                class="btn-containined flex">
                <span class="btn-contained-text">{{ rightText }}</span>
            </v-btn>
        </div>
    </div>
</template>

<script>
export default ({
    props: {
        leftText: { type: String, required: true },
        rightText: { type: String, required: true },
        isSubmiting: { type: String, required: true }
    }
});
</script>

<style scoped>
.bottom-sticky-btn-container {
    display: none;
}

@media (max-width:950px) {
    .bottom-sticky-btn-container {
        display: block;
        position: fixed;
        bottom: 0;
        left: 0;
        right: 0;
        background-color: #fff;
        padding: .5rem 1rem;
        z-index: 20;
    }

    .header-btn-container {
        display: flex;
        align-items: center;
        justify-content: space-between;
        column-gap: 1.5rem;
    }

    .flex {
        flex: 1;
    }

    .btn-border {
        border: 0.1rem solid var(--red-font);
    }

    .btn-border-text {
        font-weight: var(--font-weight-bold);
        font-size: var(--font-size-small);
        color: var(--red-font);
    }

    .btn-containined {
        background-color: var(--primary-color);
        font-weight: var(--font-weight-bold);
        font-size: var(--font-size-small);
    }

    .btn-contained-text {
        color: var(--text-white-color);
    }

    :deep(.v-btn--variant-elevated) {
        box-shadow: none;
    }

    :deep(.v-btn) {
        letter-spacing: 0 !important;
    }
}
</style>