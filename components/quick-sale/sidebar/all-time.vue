<!-- All Time Filter Sidebar Component -->
<!-- Provides date range filtering options for quick sale transactions -->
<template>
    <div class="side-bar-container month-sidebar" v-if="currentView === 'all-time'">
        <v-card class="sidebar-card">
            <!-- Sidebar Header Section -->
            <div class="sidebar-header">
                <!-- Close button to return to quick sale view -->
                <v-icon @click="handleCurrentView('quick-sale')" icon="mdi-close" size="24" color="#566A7F" />
                <p class="card-title-text">All Time</p>
                <p />
            </div>

            <!-- Sidebar Content Section -->
            <div class="sidebar-card-content">
                <div class="sidebar-card-main">
                    <!-- Date Range Preset Selector -->
                    <v-select 
                        label="Date Range" 
                        :items="['Yesterday', 'Today', '7 days', 'Month', 'Custom']"
                        variant="outlined" 
                        class="select-input mb-4" 
                        v-model="dateType"
                        @update:modelValue="dateSelection" 
                    />

                    <!-- Custom Date Range Input Fields -->
                    <div class="input-container">
                        <!-- Start Date Input -->
                        <v-text-field 
                            class="details-input mb-4 cursor-pointer" 
                            type="date" 
                            density="comfortable"
                            color="#002478" 
                            v-model="from_date" 
                            label="Start Date" 
                            variant="outlined"
                            @change="changedate" 
                        />
                        <!-- End Date Input -->
                        <v-text-field 
                            class="details-input mb-4 cursor-pointer" 
                            type="date" 
                            density="comfortable"
                            color="#002478" 
                            v-model="to_date" 
                            :min="from_date" 
                            label="End Date" 
                            variant="outlined" 
                        />
                    </div>
                </div>
            </div>
        </v-card>

        <!-- Action Buttons Container -->
        <div class="select-service-btn-container">
            <!-- Cancel Button -->
            <v-btn variant="outlined" color="#002478" class="select-service-btn" @click="clearDuration()">
                <p style="color:#002478">Cancel</p>
            </v-btn>
            <!-- Apply Button -->
            <v-btn color="#002478" class="select-service-btn" @click="getAppointment()">
                <p>Apply</p>
            </v-btn>
        </div>
    </div>
</template>

<script setup>
import moment from "moment";

// Event emitter for parent communication
const emit = defineEmits(['current-view-update']);

// Initial state for date range selection
const dateType = ref('7 days');
const from_date = ref(moment().subtract(7, 'days').format("YYYY-MM-DD"));
const to_date = ref(moment().format("YYYY-MM-DD"));

// Component props
const props = defineProps({
    currentView: { type: String, required: true }, // Controls sidebar visibility
});

// Handles preset date range selection
const dateSelection = (val) => {
    const currentDate = moment();
    
    // Set date range based on selected preset
    switch(val) {
        case 'Today':
            from_date.value = currentDate.format("YYYY-MM-DD");
            to_date.value = currentDate.format("YYYY-MM-DD");
            break;
        case 'Yesterday':
            from_date.value = moment().subtract(1, 'days').format("YYYY-MM-DD");
            to_date.value = currentDate.format("YYYY-MM-DD");
            break;
        case '7 days':
            from_date.value = moment().subtract(7, 'days').format("YYYY-MM-DD");
            to_date.value = currentDate.format("YYYY-MM-DD");
            break;
        case 'Month':
            from_date.value = moment().startOf('month').format("YYYY-MM-DD");
            to_date.value = currentDate.format("YYYY-MM-DD");
            break;
        case 'Custom':
            from_date.value = moment().subtract(30, 'days').format("YYYY-MM-DD");
            to_date.value = currentDate.format("YYYY-MM-DD");
            break;
    }
}

// Resets date selection to default state
const clearDuration = () => {
    dateType.value = null;
    from_date.value = null;
    to_date.value = null;
}

// Switches to custom mode when date is manually changed
const changedate = () => {
    dateType.value = 'Custom';
}

// Emits selected date range to parent component
const getAppointment = () => {
    emit('current-view-update', {
        'type': 1,
        'view': 'quick-sale',
        'from_date': from_date.value,
        'to_date': to_date.value
    });
}

// Handles view navigation
const handleCurrentView = (params) => {
    emit('current-view-update', params);
}
</script>

<style scoped src="../../../pages/new-appointment.css" />
<style scoped>
.sidebar-card {
    height: 100vh;
}

.select-service-btn-container {
    flex-direction: row !important;
    column-gap: 1rem;
}

.select-service-btn {
    flex: 1;
}
</style>