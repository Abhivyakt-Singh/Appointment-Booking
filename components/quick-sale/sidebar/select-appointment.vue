<!-- Select Appointment Sidebar Component -->
<!-- Displays a list of appointments that can be selected for quick sale processing -->
<template>
    <div class="side-bar-container sale-sidebar select-appointment-sidebar" v-if="currentView === 'select-appointment'">
        <v-card style="height:100vh">
            <!-- Sidebar Header -->
            <div class="sidebar-header">
                <!-- Back button to return to previous view -->
                <v-icon @click="handleSideBarBack" icon="mdi-keyboard-backspace mdi" size="24" color="#566A7F" />
                <p class="card-title-text">Select Appointment</p>
                <p />
            </div>

            <!-- Loading skeleton while fetching appointments -->
            <div v-if="loading">
                <div v-for="n in 5" :key="n" class="skeleton h8 mh1 skeleton-text skeleton-text__body" />
            </div>

            <!-- Main content area with appointments list -->
            <div v-else class="sidebar-card-content scroll__">
                <!-- Search bar for filtering appointments -->
                <v-card-text class="search-bar-container">
                    <div class="search-container">
                        <input placeholder="Search Appointments..." type="search" v-model="searchTerm" />
                        <v-icon icon="mdi-magnify" size="22" color="#566A7F" />
                    </div>
                </v-card-text>

                <!-- Appointments list with individual appointment cards -->
                <div v-if="appointmentsList.length > 0" class="sidebar-card-main mt-2" v-for="item in appointmentsList">
                    <AppointmentCard 
                        :showLoc="showLoc" 
                        :appointment="item"
                        :handleAppointmentSelect="handleAppointmentSelect" 
                    />
                </div>

                <!-- Message when no appointments are found -->
                <div v-else class="no-appointment">
                    <p>No Appointment</p>
                </div>
            </div>
        </v-card>
    </div>
</template>

<script>
import AppointmentCard from '../../reusable/quick-sale/appointment-card.vue'
import { useLocationStore } from '~/store/location';
import { useAuthStore } from "~/store/auth";
import { useClientStore } from "@/store/client";

export default {
    data() {
        return {
            appointmentsList: ref([]),  // Stores the list of filtered appointments
            locationStore: useLocationStore(),  // Location store for managing location data
            authStore: useAuthStore(),  // Auth store for user authentication data
            clientStore: useClientStore(),  // Client store for managing client data
            loading: false  // Controls loading state while fetching appointments
        }
    },
    props: {
        currentView: { type: String, required: true },  // Current view state
        toggleSideBarBack: { type: Function },  // Function to handle sidebar back navigation
        currentBackState: { type: String },  // Previous state to return to
        handleAppointmentSelect: Function,  // Callback for appointment selection
        showLoc: { deafult: true }  // Controls location display visibility
    },
    components: {
        AppointmentCard
    },
    async mounted() {
        this.loading = true
        const { getAppointments } = useQuickSale();

        // Fetch appointments for the current location
        var res = await getAppointments({ 
            location_id: this.locationStore.locationId ? this.locationStore.locationId : 1 
        });

        // Process and filter appointments based on permissions and client data
        this.appointmentsList = [];
        res.data.forEach(e => {
            let isOwnAppt = false;
            let includeAppt = false;

            // Check if appointment belongs to current quick sale client
            if (this.clientStore.quickSaleData == null || this.clientStore.quickSaleData.id == e.customer_id) {
                includeAppt = true;
            }

            // Filter appointments based on staff permissions
            e.appointment_services.forEach(s => {
                if (s.staff_id == this.authStore.user.staff.id) {
                    isOwnAppt = true;

                    // Include if user can checkout their own appointments
                    if (isPermissionGrantHandler('checkout_self_appointment') && isOwnAppt, includeAppt) {
                        this.appointmentsList.push(e);
                    }
                } else {
                    // Include if user can checkout others' appointments
                    if (isPermissionGrantHandler('checkout_other_appointment') && isOwnAppt, includeAppt) {
                        this.appointmentsList.push(e);
                    }
                }
            });
        });
        this.loading = false
    }, 
    methods: {
        // Update current view state
        handleCurrentView(params) {
            this.$emit('current-view-update', params)
        },
        // Handle back navigation
        handleSideBarBack() {
            if (this?.toggleSideBarBack) {
                this?.toggleSideBarBack(this?.currentBackState)
            } else {
                handleCurrentViewClick('new-sale')
            }
        },
        // Handle appointment selection and navigate back to new sale view
        handleAppointmentSelect(appointment) {
            this.$props.handleAppointmentSelect(appointment);
            this.$emit('current-view-update', 'new-sale')
        }
    }
}
</script>

<style scoped src="../../../pages/new-appointment.css" />
<style scoped>
.active {
    background: #EEF3FF;
    border-left: 0.2rem solid #002478 !important;
}

.scroll__ {
    height: 90vh;
    padding-bottom: 5rem;
}

.no-appointment {
    padding: .5rem 1rem;
}

.no-appointment p {
    font-size: 1.8rem;
    text-align: center;
    color: #002478;
}

.search-container {
    border: 1px solid #566a7f;
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: #566a7f99;
    margin: 0.4rem 0 !important;
    padding-right: 1rem;
    border-radius: 20rem;
    width: 90%;
}

.search-container input {
    border: none;
    flex: 1;
    padding: 0.8rem 2rem;
    outline: none;
    border-radius: 20rem;
    font-size: clamp(var(--font-size-small), 2.5vw, var(--font-size-medium));
}

.search-container input::-webkit-input-placeholder {
    font-size: 1.1rem;
    color: #566a7f99;
}

.search-bar-container {
    display: flex;
    justify-content: center;
    align-items: center;
}
</style>