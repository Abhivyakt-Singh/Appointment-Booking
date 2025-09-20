<template>
    <!-- Add Service Sidebar (Visible when currentView is 'add-service') -->
    <div v-if="currentView === 'add-service'" class="side-bar-container add-Service-sidebar">
        <v-card style="height:100%">
            <div class="sidebar-header">
                <v-icon @click="handleCurrentViewClick('new-appointment')" icon="mdi-close" size="24" color="#566A7F" />
                <p class="card-title-text">Service #{{ currentServiceIndex }}</p>
                <p />
            </div>
            <div class="sidebar-card-content">
                <div class="sidebar-card-main" style="height:80vh;">
                    <!-- Service Selection -->
                    <div v-if="!selectedServices" @click="currentViewService = 'services-list'">
                        <v-select label="Select Service" variant="outlined" class="select-input service-selectbar" readonly />
                    </div>
                    <div v-else v-ripple @click="currentViewService = 'services-list'"
                        class="select-content-container service-sidebar-container select-border">
                        <div class="select-service">
                            <div class="service-content">
                                <div class="badge" :style="selectedServices?.service?.color && {background:selectedServices?.service.color}" />
                                <div class="service-text-container">
                                    <h6>{{ selectedServices?.fullName }}</h6>
                                    <p>{{ selectedServices?.advance_pricing?.length > 0 ? selectedServices?.advance_pricing[0]?.duration : selectedServices?.duration }} Min</p>
                                </div>
                            </div>
                            <p class="service-price">
                                From ${{ selectedServices?.advance_pricing?.length > 0 ? selectedServices?.advance_pricing[0]?.price : selectedServices?.price }}
                                <v-icon icon="mdi-menu-right" size="22" color="#757D8A" />
                            </p>
                        </div>
                    </div>

                    <!-- Advanced Pricing Warning -->
                    <p class="warning-msg mt-3" v-if="selectedServices?.advance_pricing?.length > 0">
                        <v-icon>mdi-alert</v-icon> Price is modified due to advanced pricing option
                    </p>

                    <!-- Staff/Service Availability Warnings -->
                    <p class="warning-msg mt-3" v-if="errors.serviceNotAssigned">
                        <v-icon>mdi-alert</v-icon> This staff is not providing this service
                    </p>
                    <p class="warning-msg mt-3" v-if="errors.staffNotAvailable">
                        <v-icon>mdi-alert</v-icon> This staff is not available
                    </p>

                    <!-- Start/End Time Selection -->
                    <div class="input-container mtInput mb-4">
                        <v-select label="Start Time" :items="timeSlots" v-model="startTime" variant="outlined"
                            :error="enableStartTimeError" class="select-input" />
                        <v-select label="End Time" :items="endTimeOptions" v-model="endTime" variant="outlined"
                            :error="enableEndTimeError" :disabled="selectedServices?.has_processing_time == 1 || !selectedServices"
                            class="select-input" />
                    </div>

                    <!-- Processing Time Selection (Conditional) -->
                    <div class="input-container isMobile_class mtInput" v-if="selectedServices?.has_processing_time == 1">
                        <v-select label="Setup Time" v-model="setupTime" :items="processingTimeSlots" variant="outlined"
                            class="select-input" item-title="title" item-value="value" />
                        <v-select label="Processing Time" v-model="processingTime" :items="processingTimeSlots"
                            variant="outlined" class="select-input" item-title="title" item-value="value" />
                        <v-select label="Finish Time" v-model="finishTime" :items="processingTimeSlots"
                            variant="outlined" class="select-input" item-title="title" item-value="value" />
                    </div>

                    <!-- Staff Selection -->
                    <Select placeholder="Select Staff" :name="selectedStaff?.name" :hasImage="true"
                        @get-select="currentViewService = 'staff-list'" :url="selectedStaff?.image" :style="selectedServices?.has_processing_time == 1 && {marginTop:'2rem !important'}"/>


                    <!-- Resource Selection (Conditional) -->
                    <v-select label="Resources" variant="outlined" class="select-input resource-inp" v-model="resource"
                        :items="resourceOptions" item-title="displayLabel" item-value="selectedValue"
                        :disabled="resourceOptions.length==0 || !selectedServices || selectedServices?.service?.has_resource_enable == 0" />
                </div>
            </div>
        </v-card>
        <div class="select-service-btn-container both-btn">
            <v-btn color="#002478" class="select-service-btn" :disabled="!enableSaveBtn" @click="handleSave">
                <p>Save</p>
            </v-btn>
        </div>
    </div>
    <!-- Service Selection Sidebar -->
    <ServiceSideBarNew v-if="currentViewService == 'services-list'" :staff="selectedStaff" :currentView="currentViewService"
        @current-view-update="() => currentViewService = 'add-service'" :currentViewBack="currentViewBack"
        context="calendar" :handleServiceSelect="handleSelectService" />
    <!-- Staff Selection Sidebar -->
    <StaffSideBar v-if="currentViewService == 'staff-list'"
        @current-view-update="() => currentViewService = 'add-service'" :currentViewBack="currentViewBack"
        :currentView="currentViewService" context="calendar" @set-staff="handleSelectStaff"
        :availabilityObject="dataprepForStaff()" fromView="new-appt" />
</template>

<script>
import moment from "moment";
import ServiceSideBarNew from '@/components/service/sidebar.vue';
import StaffSideBar from '@/components/calendar/sidebar/staff.vue';
import Select from "@/components/select/component.vue";

const { getAvailability } = useStaff();
const { getAdvancePricingOption } = useService();

export default {
    components: { ServiceSideBarNew, StaffSideBar, Select },
    data() {
        return {
            startTime: null,  //  Start time selection
            endTime: null,  //  End time selection
            setupTime: null,  //  Setup time selection
            processingTime: null,  //  Processing time selection
            finishTime: null,  //  Finish time selection
            errors: {  //  Error messages
                setupTime: false,
                processingTime: false,
                finishTime: false,
                staffNotProviding: false,
                serviceNotAssigned: false,
                staffNotAvailable: false,
                resourceNotAvailable: false,
            },
            selectedServices: null,  // Selected service
            selectedStaff: null,  // Selected staff
            enableStartTimeError: false,  // Enable start time error
            enableEndTimeError: false,  // Enable end time error
            enableSaveBtn: false,  // Enable save button
            timeSlots: ["12:00 AM", "12:10 AM", "12:20 AM", "12:30 AM", "12:40 AM", "12:50 AM", "01:00 AM", "01:10 AM", "01:20 AM", "01:30 AM", "01:40 AM", "01:50 AM", "02:00 AM", "02:10 AM", "02:20 AM", "02:30 AM", "02:40 AM", "02:50 AM", "03:00 AM", "03:10 AM", "03:20 AM", "03:30 AM", "03:40 AM", "03:50 AM", "04:00 AM", "04:10 AM", "04:20 AM", "04:30 AM", "04:40 AM", "04:50 AM", "05:00 AM", "05:10 AM", "05:20 AM", "05:30 AM", "05:40 AM", "05:50 AM", "06:00 AM", "06:10 AM", "06:20 AM", "06:30 AM", "06:40 AM", "06:50 AM", "07:00 AM", "07:10 AM", "07:20 AM", "07:30 AM", "07:40 AM", "07:50 AM", "08:00 AM", "08:10 AM", "08:20 AM", "08:30 AM", "08:40 AM", "08:50 AM", "09:00 AM", "09:10 AM", "09:20 AM", "09:30 AM", "09:40 AM", "09:50 AM", "10:00 AM", "10:10 AM", "10:20 AM", "10:30 AM", "10:40 AM", "10:50 AM", "11:00 AM", "11:10 AM", "11:20 AM", "11:30 AM", "11:40 AM", "11:50 AM", "12:00 PM", "12:10 PM", "12:20 PM", "12:30 PM", "12:40 PM", "12:50 PM", "01:00 PM", "01:10 PM", "01:20 PM", "01:30 PM", "01:40 PM", "01:50 PM", "02:00 PM", "02:10 PM", "02:20 PM", "02:30 PM", "02:40 PM", "02:50 PM", "03:00 PM", "03:10 PM", "03:20 PM", "03:30 PM", "03:40 PM", "03:50 PM", "04:00 PM", "04:10 PM", "04:20 PM", "04:30 PM", "04:40 PM", "04:50 PM", "05:00 PM", "05:10 PM", "05:20 PM", "05:30 PM", "05:40 PM", "05:50 PM", "06:00 PM", "06:10 PM", "06:20 PM", "06:30 PM", "06:40 PM", "06:50 PM", "07:00 PM", "07:10 PM", "07:20 PM", "07:30 PM", "07:40 PM", "07:50 PM", "08:00 PM", "08:10 PM", "08:20 PM", "08:30 PM", "08:40 PM", "08:50 PM", "09:00 PM", "09:10 PM", "09:20 PM", "09:30 PM", "09:40 PM", "09:50 PM", "10:00 PM", "10:10 PM", "10:20 PM", "10:30 PM", "10:40 PM", "10:50 PM", "11:00 PM", "11:10 PM", "11:20 PM", "11:30 PM", "11:40 PM", "11:50 PM"],
            processingTimeSlots: [
                { title: '5 Min', value: 5 },
                { title: '10 Min', value: 10 },
                { title: '15 Min', value: 15 },
                { title: '20 Min', value: 20 },
                { title: '25 Min', value: 25 },
                { title: '30 Min', value: 30 },
                { title: '35 Min', value: 35 },
                { title: '40 Min', value: 40 },
                { title: '45 Min', value: 45 },
                { title: '50 Min', value: 50 },
                { title: '55 Min', value: 55 },
                { title: '60 Min', value: 60 },
                { title: '65 Min', value: 65 },
                { title: '70 Min', value: 70 },
                { title: '75 Min', value: 75 },
                { title: '80 Min', value: 80 },
                { title: '85 Min', value: 85 },
                { title: '90 Min', value: 90 },
                { title: '95 Min', value: 95 },
                { title: '100 Min', value: 100 },
                { title: '105 Min', value: 105 },
                { title: '110 Min', value: 110 },
                { title: '115 Min', value: 115 },
                { title: '120 Min', value: 120 },
                { title: '125 Min', value: 125 },
                { title: '130 Min', value: 130 },
                { title: '135 Min', value: 135 },
                { title: '140 Min', value: 140 },
                { title: '145 Min', value: 145 },
                { title: '150 Min', value: 150 },
                { title: '155 Min', value: 155 },
                { title: '160 Min', value: 160 },
                { title: '165 Min', value: 165 },
                { title: '170 Min', value: 170 },
                { title: '175 Min', value: 175 },
                { title: '180 Min', value: 180 },
                { title: '185 Min', value: 185 },
                { title: '190 Min', value: 190 },
                { title: '195 Min', value: 195 },
                { title: '200 Min', value: 200 },
                { title: '205 Min', value: 205 },
                { title: '210 Min', value: 210 },
                { title: '215 Min', value: 215 },
                { title: '220 Min', value: 220 },
                { title: '225 Min', value: 225 },
                { title: '230 Min', value: 230 },
                { title: '235 Min', value: 235 },
                { title: '240 Min', value: 240 }
            ],
            resource: ref(''),  // Resource data
            resourceOptions: ref([]),  // Resource options
            currentViewService: ref('null'),  // Current view service
        }
    },
    methods: {
        // Handle selected service, fetch resources, check its availability, and check advance pricing
        handleSelectService(data) {
            this.selectedServices = data;
            this.setupTime = parseInt(data.setup_time);
            this.processingTime = parseInt(data.processing_time);
            this.finishTime = parseInt(data.finish_time);
            this.endTime = moment(this.startTime, 'h:mm:ss A').add(data.duration, 'minutes').format('hh:mm A');
            this.fetchResources();
            this.checkAvailability();
            this.checkAdvancePricing();
        },
        // Handle selected staff, check its availability, and check advance pricing
        handleSelectStaff(data) {
            this.selectedStaff = data;
            this.checkAvailability();
            this.checkAdvancePricing();
            this.fetchResources();
        },
        // Check availability of both the selected staff and selected service.
        async checkAvailability() {
            // Check if required data (date, times, staff, and service) is available
            if (this.currentDate && this.startTime && this.endTime && this.selectedStaff) {
                // Proceed only if a service is selected and its ID is available
                if (this.selectedServices && this.selectedServices.service_id) {
                    var obj = {
                        "service_id": this.selectedServices.service_id,
                        "date": moment(this.currentDate).format('YYYY-MM-DD'),
                        "start_time": moment(this.startTime, 'hh:mm A').format('h:mm A'),
                        "end_time": moment(this.endTime, 'hh:mm A').format('hh:mm A'),
                        "staff": this.selectedStaff.id,
                    }
                    var res = await getAvailability(obj || {});
                    this.errors.serviceNotAssigned = this.selectedServices.service_id ? !res.provide : false;
                    this.errors.staffNotAvailable = this.selectedStaff ? !res.working : false;
                } else {
                    // If no service is selected, reset the serviceNotAssigned error flag.
                    this.errors.serviceNotAssigned = false;
                }
            }
        },
        // Checks whether any advance pricing options are applicable for the selected service and staff member
        async checkAdvancePricing() {
            // Check if both service and staff are selected
            if (this.selectedServices && this.selectedStaff) {
                var obj = {
                    service_id: this.selectedServices?.service_id,
                    staff_id: this.selectedStaff?.id,
                }
                var res = await getAdvancePricingOption(obj || {});
                if(res.data.length > 0){
                    this.selectedServices.advance_pricing = res.data;
                }else{
                    this.selectedServices.advance_pricing = [];
                }
            }
        },
        // Handles current view click event and emits the updated view to the parent component
        handleCurrentViewClick(view) {
            this.$emit('current-view-update', view);
        },
        // Emits the service data in parent component
        handleSave() {
            // Create a data object containing the selected service information
            const serviceData = {
                service: this.selectedServices,  // Selected service object
                staff: this.selectedStaff,  // Selected staff object
                startTime: this.startTime,  // Selected start time
                endTime: this.endTime,  // Calculated/selected end time
                processingTime: this.processingTime,  // Selected processing time (if applicable)
                setupTime: this.setupTime,  // Selected setup time (if applicable)
                finishTime: this.finishTime,  // Selected finish time (if applicable)
                resource: this.resource,  // Selected resource (if applicable)
            };
            this.$emit("set-service-card", serviceData);  // Emit the 'set-service-card' event with the serviceData object as payload
        },
        // Checks if the selected end time is after the selected start time.
        handleTimeConflict() {
            // If endTime is not selected, exit the function (no conflict to check).
            if (!this.endTime) return;
            const startTimeMoment = moment(this.startTime, 'hh:mm A');
            const endTimeMoment = moment(this.endTime, 'hh:mm A');

            if (startTimeMoment.isBefore(endTimeMoment)) {
                this.enableEndTimeError = false;
            } else {
                // Conflict detected, enable the end time error
                this.enableEndTimeError = true;
            }
        },
        // Handle save button click
        handleSaveBtn() {
            if (this.startTime && this.endTime && this.selectedServices && this.selectedStaff) {
                this.enableSaveBtn = true;
            } else {
                this.enableSaveBtn = false
            }
        },
        // Calculates the end time of a service based on the selected start time and the service's setup, processing, and finish times
        calculateEndTime() {
            // If no service is selected, exit the function.
            if (this.selectedServices == null) return;

            // Proceed only if the service has processing time enabled.
            if (this.selectedServices.has_processing_time == 1) {
                const startTimeMoment = moment(this.startTime, 'hh:mm A');  // Parse the start time using moment
                let totalDuration = moment.duration(0, 'minutes');  // Initialize total duration

                // Add setup time to the total duration if it's defined
                if (this.setupTime !== null) {
                    totalDuration.add(moment.duration(parseInt(this.setupTime), 'minutes'));
                }

                // Add processing time to the total duration if it's defined
                if (this.processingTime !== null) {
                    totalDuration.add(moment.duration(parseInt(this.processingTime), 'minutes'));
                }

                // Add finish time to the total duration if it's defined
                if (this.finishTime !== null) {
                    totalDuration.add(moment.duration(parseInt(this.finishTime), 'minutes'));
                }

                // Calculate the end time by adding the total duration to the start time
                const endTimeMoment = startTimeMoment.clone().add(totalDuration);

                // Format the end time as 'hh:mm A'
                const endTimeFormatted = endTimeMoment.format('hh:mm A');

                // Update the endTime data property with the calculated end time
                this.endTime = endTimeFormatted;
            }
        },
        async fetchResources() {
            // Check if the necessary data (date, times, and service) is available
            if (this.currentDate && this.startTime && this.endTime && this.selectedServices) {
                const { getAppointmentResources } = useAppointment();
                const res = await getAppointmentResources({
                    "service_id": this.selectedServices.service_id,  // Selected service ID
                    "date": moment(this.currentDate).format('YYYY/MM/DD'),  // Selected date (formatted)
                    "start_time": moment(this.startTime, 'hh:mm A').format('HH:MM'),  // Selected start time (formatted as 24-hour)
                    "end_time": moment(this.endTime, 'hh:mm A').format('HH:MM')  // Selected end time (formatted as 24-hour)
                });

                // Initialize an empty array to store resource options
                var options = [];
                var resource = null;  // Initialize selected resource

                // Process the response data if available
                if (res?.data?.length > 0) {
                    res.data?.map(el => {
                        if (el.id == this.resource) {
                            resource = this.resource;
                        }

                        // Add the resource to the options array, including availability information
                        options.push({
                            displayLabel: el.resource.name,
                            selectedValue: parseInt(el.resource.id),
                            available: el.isAvailable
                        })
                    })
                }

                // Update the component's data properties with the fetched resources and potentially maintain the selection
                this.resource = resource;
                this.resourceOptions = options;
            }
        },
        dataprepForStaff() {
            return {
                "service":{'service_id': this.selectedServices?.service_id},
                "date": moment(this.currentDate).format('YYYY-MM-DD'),
                "startTime": this.startTime,
                "endTime": this.endTime
            }
        }

    },
    props: {
        currentView: { type: String, required: false },
        currentViewBack: { type: String },
        currentServiceIndex: String,
        selectStaff:{ type: String },
        currentDate: String,
        allServices: { type: Array },
        updatedTimes: Array
    },
    watch: {
        startTime(newValue, oldValue) {
            // When startTime changes, update endTime based on service duration.
            this.endTime = moment(newValue, 'h:mm:ss A').add(this.selectedServices?.duration ? this.selectedServices?.duration : 10, 'minutes').format('hh:mm A');

            this.handleSaveBtn(); // Check if save button should be enabled

            if (this.selectedServices) {
                if (this.selectedServices.has_processing_time == 1) {
                    this.calculateEndTime(); // Recalculate endTime if service has processing time
                }
            }
            this.fetchResources(); // Fetch resources based on new startTime
            this.checkAvailability(); // Check availability based on new startTime
        },
        endTime(newValue, oldValue) {
            // When endTime changes, update button status and check availability
            this.handleSaveBtn(); // Check if save button should be enabled.
            this.fetchResources(); // Fetch updated resources based on the new end time.
            this.checkAvailability(); // Check staff and service availability.
        },
        setupTime(newValue, oldValue) {
            if (newValue != null) {
                this.handleSaveBtn(); // Check if save button should be enabled
                this.calculateEndTime(); // Recalculate end time based on new setup time.
            }
        },
        processingTime(newValue, oldValue) {
            if (newValue != null) {
                this.handleSaveBtn(); // Check if save button should be enabled
                this.calculateEndTime(); // Recalculate end time based on new processing time.
            }
        },
        finishTime(newValue, oldValue) {
            if (newValue != null) {
                this.handleSaveBtn(); // Check if save button should be enabled
                this.calculateEndTime(); // Recalculate end time based on new finish time.
            }
        },
        selectedServices(n, o) {
            // When selectedServices changes, update save button status
            this.handleSaveBtn(); // Check if the save button should be enabled or disabled.
        },
        selectedStaff(n, o) {
            // When selectedStaff changes, update save button status
            this.handleSaveBtn(); // Update the state of the save button.
        },
        resource(newValue, oldValue) {
            // When resource changes, check if the selected resource is available.
            var foundResource = this.resourceOptions?.find(el => el.selectedValue == newValue);
            if (foundResource) {
                if (foundResource.isAvailable == 0) {
                    this.errors.resourceNotAvailable = true; // Set error if resource is not available.
                } else {
                    this.errors.resourceNotAvailable = false; // Clear error if resource is available.
                }
            } else {
                this.errors.resourceNotAvailable = false; // Clear error if no resource is selected.
            }
        }
    },
    mounted() {
        // Initialize startTime, endTime, and selectedStaff based on the allServices prop.
        this.allServices.forEach(service => {
            // Set the startTime to the endTime of the previous service (or the first service in the list).
            this.startTime = service.endTime;

            // Set the endTime 10 minutes after the startTime.
            this.endTime = moment(service.endTime, 'hh:mm A').add('10', 'minutes').format('hh:mm A');

            // Set the selectedStaff to the staff associated with the current service.
            this.selectedStaff = service.staff;
        });
    },
}
</script>

<style scoped src="../../../pages/new-appointment.css" />
<style scoped>
.sidebar-card-main{
    display: flex;
    flex-direction: column;
}
.select-container{
    flex:none !important;
    margin: .8rem 0 0 0 !important;
}
.resource-inp{
    max-height: 5.6rem;
}
@media (max-width:950px) {
    .appointment-sidebar {
        z-index: 1111;
    }
    .select-content-container{
        min-height: 5rem;
    }
    .isMobile_class{
        flex-direction: column;
    }
    .isMobile_class .select-input{
        width: 100%;
    }
}
</style>