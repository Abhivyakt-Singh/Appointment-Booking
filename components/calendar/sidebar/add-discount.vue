<template>
    <div v-if="currentView === 'add-discount'" class="side-bar-container edit-item-sidebar">
        <v-card style="height:100vh">
            <div class="sidebar-header">
                <!-- Back button -->
                <v-icon @click="handleCurrentViewClick('new-sale')" icon="mdi-arrow-left" size="24" color="#566A7F" />
                <p class="card-title-text">Add Discount</p>
                <!-- Close button (currently non-functional) -->
                <v-icon icon="mdi-close" size="24" color="#566A7F" />
            </div>
            <div class="sidebar-card-content">
                <div class="add-select-discount">
                    <!-- Discount amount selection (currently placeholder) -->
                    <v-select label="Discount Amount ($)" :items="['$35']" variant="outlined" class="mr-4"></v-select>
                </div>
            </div>
        </v-card>
        <div class="select-service-btn-container both-btn">
            <!-- Delete button (currently non-functional) -->
            <v-btn color="#002478" class="select-service-btn" variant="outlined">
                <v-icon color="red" size="18">mdi-delete</v-icon>
                <p class="delete_text" style="color:rgb(0, 36, 120)">Delete</p>
            </v-btn>
            <!-- Update button -->
            <v-btn @click="handleCurrentViewClick('new-sale')" color="#002478" class="select-service-btn">
                <p>Update</p>
            </v-btn>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    currentView: { type: String }  // Current view state
});

const emit = defineEmits(['current-view-update']);

// Emits an event to update the current view
const handleCurrentViewClick = (view) => {
    emit('current-view-update', view);
};
</script>

<style scoped src="../../../pages/new-appointment.css" />
<style scoped>
.select-service-btn-container {
    display: flex;
    row-gap: 1rem;
}
.add-select-discount {
    padding: 1.5rem 1rem;
}
</style>