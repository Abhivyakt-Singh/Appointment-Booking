<!-- Location Selection Sidebar Component -->
<!-- Displays a list of available locations with selection functionality -->
<template>
    <div class="side-bar-container edit-item-sidebar sale-sidebar">
        <v-card style="height:100vh">
            <!-- Sidebar Header with navigation and close buttons -->
            <div class="sidebar-header">
                <v-icon @click="EmitToggleSideBar('null')" icon="mdi-arrow-left" size="24" color="#566A7F" />
                <p class="card-title-text">Select Location</p>
                <v-icon @click="EmitToggleSideBar('null')" icon="mdi-close" size="24" color="#566A7F" />
            </div>

            <!-- Sidebar Content Area -->
            <div class="sidebar-card-content">
                <div class="sidebar-card-main">
                    <!-- Location List - Iterates through available locations -->
                    <div class="textbox location_textbox location-list" v-for="(item, index) in locations"
                        :class="item?.id == selectedLocationId && 'selected-border'" :key="item.id"
                        @click="EmitChangeSelectedLocation(item)" v-ripple>
                        <!-- Location Item with Icon and Name -->
                        <div class="d-flex align-center">
                            <img src="~/assets/images/setting-icons/location.png" alt="" width="30" />
                            <div class="ml-5">
                                <h3 class="capitalize-first">{{ item?.name }}</h3>
                            </div>
                        </div>
                        <!-- Right chevron indicator -->
                        <v-icon size="26" color="#002478">mdi-chevron-right</v-icon>
                    </div>
                </div>
            </div>
        </v-card>
    </div>
</template>

<script>
import { useCalendar } from '../../../store/calendar';

export default {
    data() {
        return {
            calendar: useCalendar(),
        }
    },
    props: {
        toggleSideBar: { type: Function },  // Function to toggle sidebar visibility
        changeSelectedLocation: { type: Function },  // Function to handle location selection
        locations: { type: Array },  // Array of available locations
    },
    methods: {
        // Emit event to toggle sidebar visibility
        EmitToggleSideBar(value) {
            this.$emit('toggleSideBar', value);
        },
        // Handle location selection and update calendar store
        EmitChangeSelectedLocation(location) {
            this.calendar.SelectedLocation = location.id;
            this.$emit('changeSelectedLocation', location);
        }
    },
}
</script>

<style scoped src="../../../pages/new-appointment.css" />
<style scoped>
.add-tip-container {
    display: flex;
    align-items: flex-end;
    column-gap: 1rem;
}

.add-btn {
    color: #002478;
    font-size: 1.1rem;
    display: flex;
    align-items: center;
    column-gap: .5rem;
    justify-content: center;
    margin-top: 3rem;
    padding: 1rem;
}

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
    background-color: #fff;
}

.location-list:hover {
    background-color: #e9efff;
}

.rcc {
    display: flex;
    align-items: center;
    column-gap: 1rem;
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

.pointer {
    cursor: pointer;
}

.location-list-title span {
    font-size: 1.4rem;
    color: #002478;
}
</style>