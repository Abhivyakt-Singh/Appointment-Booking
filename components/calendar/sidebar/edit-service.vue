<template>
    <div class="side-bar-container add-Service-sidebar appointment-sidebar" v-if="currentView === 'edit-service'">
        <v-card style="height:100%">
            <div class="sidebar-header">
                <v-icon @click="handleCurrentViewClick('new-appointment')" icon="mdi-close" size="24" color="#566A7F" />
                <p class="card-title-text">
                    Service #{{ currentServiceIndex + 1 }}
                </p>
            </div>
            <div class="sidebar-card-content">
                <div class="sidebar-card-main" style="height:80vh">
                    <!-- Service Selection -->
                    <div v-if="!selectedServices" @click="currentViewService = 'services-list'">
                        <v-select label="Select Service" variant="outlined" class="select-input service-selectbar"
                            disabled readonly></v-select>
                    </div>
                    <div v-else v-ripple @click="currentViewService = 'services-list'"
                        class="select-content-container service-sidebar-container select-border">
                        <div class="select-service">
                            <div class="service-content">
                                <div class="badge" :style="selectedServices?.service?.color && {background:selectedServices?.service.color}"/>
                                <div class="service-text-container">
                                    <h6>{{ selectedServices?.fullName }}</h6>
                                    <p>{{ selectedServices?.advance_pricing?.length > 0 ? selectedServices?.advance_pricing[0]?.duration : selectedServices?.duration }} Min</p>
                                </div>
                            </div>
                            <p class="service-price">
                                From ${{ selectedServices?.advance_pricing?.length > 0 ? selectedServices?.advance_pricing[0]?.price : selectedServices?.price }}
                                <v-icon icon="mdi-menu-right" size="22" color="#757D8A"></v-icon>
                            </p>
                        </div>
                    </div>
                    <p class="warning-msg mt-3" v-if="selectedServices?.advance_pricing?.length > 0">
                        <v-icon>mdi-alert</v-icon> Price is modified due to advanced pricing option
                    </p>
                    <p class="warning-msg mt-3" v-if="errors?.serviceNotAssigned">
                        <v-icon>mdi-alert</v-icon> This staff is not providing this service
                    </p>

                    <!-- Time Selection -->
                    <div class="input-container mtInput mb-4">
                        <v-select label="Start Time"
                            :items="timeSlotsFun(updatedTimes?.[0]?.time, updatedTimes?.[updatedTimes?.length - 1]?.time)"
                            v-model="startTime" variant="outlined" :error="enableStartTimeError"
                            class="select-input"></v-select>
                        <v-select label="End Time"
                            :items="endTimeStart(startTime, timeSlotsFun(updatedTimes?.[0]?.time, updatedTimes?.[updatedTimes?.length - 1]?.time))"
                            v-model="endTime" variant="outlined" :error="enableEndTimeError"
                            :disabled="selectedServices?.has_processing_time == 1 || !selectedServices"
                            class="select-input"></v-select>
                    </div>
                    <div class="input-container mtInput isMobile_class" v-if="selectedServices?.has_processing_time == 1">
                        <v-select label="Setup Time" v-model="setupTime" :items="processingTimeSlots" variant="outlined"
                            class="select-input" item-title="title" item-value="value"></v-select>
                        <v-select label="Processing Time" v-model="processingTime" :items="processingTimeSlots"
                            variant="outlined" class="select-input" item-title="title" item-value="value"></v-select>
                        <v-select label="Finish Time" v-model="finishTime" :items="processingTimeSlots"
                            variant="outlined" class="select-input" item-title="title" item-value="value"></v-select>
                    </div>

                    <!-- Staff Selection -->
                    <div v-if="!selectedStaff?.name" @click="currentViewService = 'staff-list'">
                        <v-select label="Staff" variant="outlined" class="select-input service-selectbar"
                            disabled></v-select>
                    </div>
                    <Select placeholder="Select Staff" :name="selectedStaff?.name" :hasImage="true"
                        @get-select="currentViewService = 'staff-list'" :url="selectedStaff?.image"/>
                    <p class="warning-msg mt-3" v-if="errors.staffNotAvailable">
                        <v-icon>mdi-alert</v-icon> This staff is not available
                    </p>

                    <!-- Resource Selection -->
                    <v-select label="Resources" variant="outlined" class="select-input resource-inp" v-model="resource"
                        :items="resourceOptions" item-title="displayLabel" item-value="selectedValue" :disabled="resourceOptions.length==0 || !selectedServices || selectedServices?.service?.has_resource_enable == 0"></v-select>
                </div>

            </div>
        </v-card>
        <div class="select-service-btn-container both-btn">
            <v-btn color="#002478" class="select-service-btn" :disabled="!enableSaveBtn" @click="handleSave">
                Save
            </v-btn>
        </div>
    </div>

    <!-- Service List View -->
    <template v-if="currentViewService == 'services-list'">
        <ServiceSideBarNew :staff="selectedStaff" :currentView="'services-list'"
            @current-view-update="() => currentViewService = 'edit-service'" :currentViewBack="currentViewBack"
            context="calendar" :handleServiceSelect="handleSelectService" />
    </template>

    <!-- Staff List View -->
    <template v-if="currentViewService == 'staff-list'">
            <StaffSideBar @current-view-update="() => currentViewService = 'add-service'" currentViewBack="add-service" :currentView="currentViewService" context="calendar"
            @set-staff="handleSelectStaff" :availabilityObject="dataprepForStaff()" fromView="new-appt" />
    </template>
</template>

<script>
import moment from "moment";
import StaffSideBar from '@/components/calendar/sidebar/staff.vue'
import ServiceSideBar from '@/components/calendar/sidebar/service.vue'
import ServiceSideBarNew from '@/components/service/sidebar.vue'
import Select from "@/components/select/component.vue"
import { endTimeStart, timeSlotsFun } from '@/utils'
const { getAvailability } = useStaff();
const { getAdvancePricingOption } = useService();

export default {
    data() {
        return {
            startTime: null,
            endTime: null,
            setupTime: null,
            processingTime: null,
            finishTime: null,
            errors: {
                setupTime: false,
                processingTime: false,
                finishTime: false,
                staffNotProviding: false,
                serviceNotAssigned: false,
                staffNotAvailable: false,
                resourceNotAvailable: false,
            },
            selectedServices: null,
            selectedStaff: null,
            enableStartTimeError: false,
            enableEndTimeError: false,
            enableSaveBtn: false,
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
            resource: ref(''),
            resourceOptions: ref([]),
            currentViewService: ref('null')
        }
    },
    components: {
        ServiceSideBar,
        StaffSideBar,
        Select,
        ServiceSideBarNew
    },
    methods: {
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
        handleSelectStaff(data) {
            this.selectedStaff = data;
            this.fetchResources();
            this.checkAvailability();
            this.checkAdvancePricing();
        },
        async checkAvailability() {
            if (this.currentDate && this.startTime && this.endTime && this.selectedStaff) {
                var obj = {
                    "service_id": this.selectedServices?.service_id,
                    "date": moment(this.currentDate).format('YYYY-MM-DD'),
                    "start_time": this.startTime,
                    "end_time": this.endTime,
                    "staff": this.selectedStaff?.id,
                }
                var res = await getAvailability(obj || {});
                this.errors.serviceNotAssigned = this.selectedServices ? !res.provide : false;
                this.errors.staffNotAvailable = this.selectedStaff ? !res.working : false;
            }
        },
        async checkAdvancePricing() {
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
        handleCurrentViewClick(view) {
            this.$emit('current-view-update', view);
        },
        handleSave() {
            var data = {
                service: this.selectedServices,
                staff: this.selectedStaff,
                startTime: this.startTime,
                endTime: this.endTime,
                processingTime: this.processingTime,
                setupTime: this.setupTime,
                finishTime: this.finishTime,
                resource: this.resource
            }
            this.$emit("set-service-card", data);
        },
        handleSaveBtn() {
            if (this.startTime && this.endTime && this.selectedServices && this.selectedStaff) {
                this.enableSaveBtn = true;
            } else {
                this.enableSaveBtn = false
            }
        },
        calculateEndTime() {
            if (this.selectedServices == null) return;
            if (this.selectedServices.has_processing_time == 1) {
                // Parse the start time using moment
                const startTimeMoment = moment(this.startTime, 'hh:mm A');

                // Initialize total duration with zero
                let totalDuration = moment.duration(0, 'minutes');

                // Add setup duration if not null
                if (this.setupTime !== null) {
                    const setupMinutes = parseInt(this.setupTime); // Extract numeric part
                    totalDuration.add(moment.duration(setupMinutes, 'minutes'));
                }

                // Add processing duration if not null
                if (this.processingTime !== null) {
                    const processingMinutes = parseInt(this.processingTime); // Extract numeric part
                    totalDuration.add(moment.duration(processingMinutes, 'minutes'));
                }

                // Add finish duration if not null
                if (this.finishTime !== null) {
                    const finishMinutes = parseInt(this.finishTime); // Extract numeric part
                    totalDuration.add(moment.duration(finishMinutes, 'minutes'));
                }

                // Calculate end time
                const endTimeMoment = startTimeMoment.clone().add(totalDuration);

                // Format end time as 'hh:mm A'
                const endTimeFormatted = endTimeMoment.format('hh:mm A');
                this.endTime = endTimeFormatted
            }
        },
        async fetchResources() {
            if (this.currentDate && this.startTime && this.endTime && this.selectedServices) {
                const { getAppointmentResources } = useAppointment();
                const res = await getAppointmentResources({
                    "service_id": this.selectedServices.service_id,
                    "date": moment(this.currentDate).format('YYYY/MM/DD'),
                    "start_time": moment(this.startTime, 'hh:mm A').format('HH:MM'),
                    "end_time": moment(this.endTime, 'hh:mm A').format('HH:MM')
                })
                var options = [];
                var resource = null;
                if (res?.data?.length > 0) {
                    res.data?.map(el => {
                        options.push({
                            displayLabel: el.resource.name,
                            selectedValue: parseInt(el.resource.id),
                            available: el.isAvailable
                        })
                    })
                }
                this.resourceOptions = options;
                var resource = null;
                for (let i = 0; i < this.resourceOptions.length; i++) {
                    if (this.resourceOptions[i].selectedValue == this.resource) {
                        resource = this.resource;
                    }
                }
                this.resource = resource;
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
        pre_service: { type: Object },
        currentDate: String,
        updatedTimes: Array
    },
    watch: {
        startTime(newValue, oldValue) {
            this.endTime = moment(newValue, 'h:mm:ss A').add( this.selectedServices?.duration ? this.selectedServices?.duration : 10 , 'minutes').format('hh:mm A')
            this.handleSaveBtn();
            if (this.selectedServices) {
                if (this.selectedServices.has_processing_time == 1) {
                    this.calculateEndTime();
                }
            }
            this.fetchResources();
            this.checkAvailability();
        },
        endTime(newValue, oldValue) {
            this.handleSaveBtn();
            this.fetchResources();
            this.checkAvailability();
        },
        setupTime(newValue, oldValue) {
            if (newValue != null) {
                this.handleSaveBtn();
                this.calculateEndTime();
            }
        },
        processingTime(newValue, oldValue) {
            if (newValue != null) {
                this.handleSaveBtn();
                this.calculateEndTime();
            }
        },
        finishTime(newValue, oldValue) {
            if (newValue != null) {
                this.handleSaveBtn();
                this.calculateEndTime();
            }
        },
        selectedServices(n, o) {
            this.handleSaveBtn()
        },
        selectedStaff(n, o) {
            this.handleSaveBtn();
        },
        resource(newValue, oldValue) {
            var foundResource = this.resourceOptions?.find(el => el.selectedValue == newValue);
            if (foundResource) {
                if (foundResource.isAvailable == 0) {
                    this.errors.resourceNotAvailable = true;
                } else {
                    this.errors.resourceNotAvailable = false;
                }
            } else {
                this.errors.resourceNotAvailable = false;
            }
        }
    },
    mounted() {
        if (this.pre_service) {
            this.selectedServices = this.pre_service.service;
            this.startTime = this.pre_service.startTime;
            this.endTime = this.pre_service.endTime;
            this.setupTime = this.pre_service.setupTime;
            this.processingTime = this.pre_service.processingTime;
            this.finishTime = this.pre_service.finishTime;
            this.selectedStaff = this.pre_service.staff;
            this.resource = this.pre_service.resource;
        }
    }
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
    margin: 1.5rem 0 0 0 !important;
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