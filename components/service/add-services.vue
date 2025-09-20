<template>
    <div class="add-services-container">
        <img src="../../assets/images/services/shop.png" alt="shopping-bag" />
        <p>
            Assign services for this staff to be available for booking.{{ cardText }}
        </p>
        <v-btn @click="handleClick" color="#002478">
            <span class="assign-text">
                Assign Services
            </span>
        </v-btn>
    </div>
</template>

<script>
export default ({
    props: {
        title: { type: String, required: true },
        cardText: { type: String }
    },
    methods: {
        handleClick() {
            this.$emit('childClick', 'Custom data');
        },
    },
    data() {
        return {
            items: [
                { id: 1, name: 'Item 1' },
                { id: 1, name: 'Item 1' },
                { id: 1, name: 'Item 1' },
                { id: 1, name: 'Item 1' },
                { id: 1, name: 'Item 1' },
            ],
        }
    }
})
</script>

<style scoped>
.add-services-container {
    padding: 1rem 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    row-gap: 1rem;
}

.add-services-container img {
    width: 6rem;
}

.add-services-container p {
    color: #566a7f;
    font-size: 1.2rem;
}

.assign-text {
    font-size: var(--font-size-small);
    font-weight: var(--font-weight-bold);
    color: var(--text-white-color);
}
</style>