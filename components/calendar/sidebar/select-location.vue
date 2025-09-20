<template>
    <!-- Main sidebar container -->
    <div class="side-bar-container edit-item-sidebar sale-sidebar">
        <v-card style="height:100vh">
            <!-- Header section with back button and title -->
            <div class="sidebar-header">
                <v-icon 
                    @click="handleCurrentViewClick()" 
                    icon="mdi-arrow-left" 
                    size="24"
                    color="#566A7F"
                />
                <p class="card-title-text">Select Location</p>
                <div />
            </div>

            <!-- Location list content -->
            <div class="sidebar-card-content">
                <div class="sidebar-card-main mt-8" v-if="locations.length > 1">
                    <!-- Location items loop -->
                    <div 
                        class="textbox location_textbox location-list" 
                        v-for="item in locations"
                        :class="item?.id == calendarStore.mobileLocation.id && 'selected-border'" 
                        :key="item.id"
                        @click="selectedLocationHandler(item.id, item)" 
                        v-ripple
                    >
                        <!-- Location item content -->
                        <div class="d-flex align-center">
                            <img src="~/assets/images/setting-icons/location.png" alt="" width="30" />
                            <div class="ml-5">
                                <h3>{{ item?.name }}</h3>
                            </div>
                        </div>
                        <v-icon size="26" color="#002478">mdi-chevron-right</v-icon>
                    </div>
                </div>
            </div>
        </v-card>
    </div>
</template>

<script setup>
// Store imports
import { useCalendar } from "@/store/calendar";
import { useLocationStore } from "@/store/location";

// Initialize stores
const calendarStore = useCalendar();
const locationStore = useLocationStore();

// Props definition
const props = defineProps({
    locations: { type: Array }
})

// Emits definition
const emit = defineEmits(['get-loction']);

// Handler for location selection
const selectedLocationHandler = (id, item) => {
    emit('get-loction', id);
    calendarStore.mobileLocation = item
    locationStore.locationId = id
};

// Handler for back button click
const handleCurrentViewClick = () => {
    emit('get-loction');
}
</script>

<style scoped src="../../../pages/new-appointment.css" />
<style scoped>
.location-list {
    cursor: pointer;
    padding: 1rem 1.4rem;
    border: 0.1rem solid #adb5bd;
    margin: 1rem 0;
    border-radius: 0.5rem;
    column-gap: 1rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: #f1f3f5;
}
.selected-border {
    border-color: #002478;
}
.location-list span {
    color: #002478;
    font-size: 1.4rem;
}
.location-list-title {
    padding: 1.5rem 2.5rem;
}
.location-list-title span {
    font-size: 1.4rem;
    color: #002478;
}
</style>