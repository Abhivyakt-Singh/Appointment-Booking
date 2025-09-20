<template>
    <div v-ripple class="d-flex align-center justify-space-between border rounded pa-4 mb-4">
        <div class="d-flex align-center px-2 py-2">
            <div class="appointment-card-text-">
                <h2>Bright Blonde Conditioner</h2>
                <p>Oribe | Stock (FM 529): 4</p>
                <p>Assign Staff - Sumedh W</p>
            </div>
        </div>
        <div class="price-container">
            <h5 class="price_">90$</h5>
            <v-icon @click="handleCurrentView('service-edit')" size="18" color="#92929D">mdi-pencil</v-icon>
        </div>
    </div>
</template>

<style scoped src="../../../pages/new-appointment.css"></style>
<style scoped>
.price-container {
    text-align: center
}

.price_ {
    margin-top: .5rem;
    font-size: 1.4rem;
    color: #002478;
}

.appointment-card-text- {
    color: #002478;
}

.appointment-card-text- h2 {
    font-size: 1.2rem;
}

.appointment-card-text- p {
    font-size: 1rem;
    color: #566A7F;
    margin-top: .2rem;
}
</style>

<script setup>

const emit = defineEmits(['current-view-update'])

const handleCurrentView = (params) => {
    emit('current-view-update', params)
}

</script>