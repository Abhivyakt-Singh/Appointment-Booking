<template>
    <div class="side-bar-container appointment-sidebar">
        <v-card>
            <div class="sidebar-header">
                <v-icon @click="clearAppt()" icon="mdi-close" size="24" color="#566A7F"></v-icon>
                <p class="card-title-text" style="color:#002478">New Appointment</p>
                <p />
            </div>
            <div class="sidebar-card-content" :style="'margin-top:4rem'">
                <div class="sidebar-card-main">
                    <div v-if="loading">
                        <div class="skeleton skeleton-text skeleton-text__body" v-for="n in 12" :key="n" />
                    </div>
                    <div v-ripple v-if="!selectedCustomer" @click="currentViewHandle('client-list')"
                        class="select_customer">
                        <v-icon size="30">mdi-account-multiple</v-icon>
                        <p class="select-customer-fz">Select Customer Or leave empty for walk-ins</p>
                        <v-icon size="30">mdi-plus-circle</v-icon>
                    </div>
                    <div v-else v-ripple
                        class="selected_customer select_customer d-flex align-center justify-space-between mb-2">
                        <div @click="currentViewHandle('client-list')" class="d-flex align-center client-view-">
                            <div class="client-letter-container">
                                <img v-if="selectedCustomer?.image" class="client-img" :src="selectedCustomer?.image"
                                    alt="" />
                                <h5 class="client-letter-" v-else>
                                    {{ getInitials(selectedCustomer?.name) }}
                                </h5>
                            </div>
                            <div>
                                <h3 class="customer_name">{{ selectedCustomer?.name }}</h3>
                                <p>{{ selectedCustomer?.email }}</p>
                            </div>
                        </div>
                        <v-icon size="20" @click="selectedCustomer = null">mdi-close</v-icon>
                    </div>
                    <v-card class="tabs">
                        <v-tabs v-model="tab">
                            <v-tab value="one">Appointment</v-tab>
                            <v-tab value="two">Notes & Info</v-tab>
                        </v-tabs>
                        <v-window v-model="tab">
                            <v-window-item value="one" class="using-flex align-start">
                                <h2 @click="showCalendar = !showCalendar" class="blue_font">{{
                                    formatedDateSingle() }}
                                    <v-icon>mdi-chevron-down</v-icon>
                                </h2>
                                <VCalendar :expanded="true" :attributes="attributes" @dayclick="handleDateClick"
                                    v-model="date" v-if="showCalendar" :is-dark="false" mode="date" style="
                                    position:absolute;
                                    z-index:1111;
                                    left:0;
                                    top:2rem;
                                    " />
                                <div v-if="showCalendar" class="date-picker-faded_"
                                    @click="showCalendar = !showCalendar" />
                                <div v-if="selectedServices.length <= 1" class="using-flex">
                                    <div v-if="selectedServices[0].service == null"
                                        @click="currentViewHandle('services-list')">
                                        <v-select label="Select Service" variant="outlined"
                                            class="select-input service-selectbar" readonly />
                                    </div>
                                    <div v-else v-ripple @click="currentViewHandle('services-list')"
                                        class="select-content-container service-sidebar-container select-border">
                                        <div class="select-service">
                                            <div class="service-content">
                                                <div class="badge"
                                                    :style="selectedServices[0]?.service?.service?.color && { background: selectedServices[0]?.service.service.color }" />
                                                <div class="service-text-container">
                                                    <h6>{{ selectedServices[0]?.service?.fullName }}</h6>
                                                    <p>{{ selectedServices[0]?.service?.advance_pricing?.length > 0 ?
                                                        selectedServices[0]?.service?.advance_pricing[0]?.duration :
                                                        selectedServices[0].service?.duration }} Min</p>
                                                </div>
                                            </div>
                                            <p class="service-price">
                                                From $
                                                {{ selectedServices[0]?.service?.advance_pricing?.length > 0 ?
                                                    selectedServices[0]?.service?.advance_pricing[0]?.price :
                                                selectedServices[0]?.service?.price }}
                                                <v-icon icon="mdi-menu-right" size="22" color="#757D8A" />
                                            </p>
                                        </div>
                                    </div>
                                    <p class="warning-msg mt-3"
                                        v-if="selectedServices[0]?.service?.advance_pricing?.length > 0">
                                        <v-icon>mdi-alert</v-icon> Price is modified due to advanced pricing option
                                    </p>
                                    <p class="warning-msg mt-3" v-if="errors?.serviceNotAssigned == true">
                                        <v-icon>mdi-alert</v-icon> This staff is not providing this service
                                    </p>
                                    <div class="input-container mtInput">
                                        <v-select label="Start Time" variant="outlined" class="select-input"
                                            v-model="selectedServices[0].startTime"
                                            :items="timeSlotsFun(updatedTimes?.[0]?.time, updatedTimes?.[updatedTimes?.length - 1]?.time)"></v-select>
                                        <v-select label="End Time" variant="outlined" class="select-input"
                                            v-model="selectedServices[0].endTime" :items="endTimeStart(selectedServices[0].startTime, timeSlotsFun(
                                                updatedTimes?.[0]?.time, updatedTimes?.[updatedTimes?.length - 1]?.time
                                            ))" :disabled="service?.has_processing_time == 1 || !service"></v-select>
                                    </div>
                                    <div class="input-container isMobile_class mtInput"
                                        v-if="selectedServices[0]?.service?.has_processing_time == 1">
                                        <v-select label="Setup Time" v-model="selectedServices[0].setupTime"
                                            :items="processingTimeSlots" variant="outlined" class="select-input"
                                            item-title="title" item-value="value"></v-select>
                                        <v-select label="Processing Time" v-model="selectedServices[0].processingTime"
                                            :items="processingTimeSlots" variant="outlined" class="select-input"
                                            item-title="title" item-value="value"></v-select>
                                        <v-select label="Finish Time" v-model="selectedServices[0].finishTime"
                                            :items="processingTimeSlots" variant="outlined" class="select-input"
                                            item-title="title" item-value="value"></v-select>
                                    </div>
                                    <div class="">
                                        <div class="input-container mtInput">
                                            <div v-if="!selectedServices[0]?.staff"
                                                @click="currentViewHandle('staff-list')" style="flex:1">
                                                <v-select label="Staff" variant="outlined"
                                                    class="select-input service-selectbar" readonly></v-select>
                                            </div>
                                            <div v-else style="flex:1 !important;max-width: calc(50% - .5rem);">
                                                <div @click="currentViewHandle('staff-list')"
                                                    class="selected-staff position-relative active">
                                                    <label>Staff</label>
                                                    <div
                                                        class="d-flex align-center justify-space-between staff-content-box">
                                                        <div class="d-flex align-center">
                                                            <img v-if="selectedServices[0]?.staff?.image"
                                                                :src="selectedServices[0]?.staff?.image" alt=""
                                                                class="rounded-circle" width="30"
                                                                style="border: .1rem solid #002478; padding: .1rem;max-height: 30px;" />
                                                            <div v-if="!selectedServices[0]?.staff?.image"
                                                                class="staff-n">{{ selectedServices[0]?.staff.name.at()
                                                                }}</div>
                                                            <h4 class="ml-2 staff-name-">{{
                                                                selectedServices[0]?.staff.name }}
                                                            </h4>
                                                        </div>
                                                        <v-icon size="22" color="#7a7a7a">mdi-menu-right</v-icon>
                                                    </div>
                                                </div>
                                                <p class="warning-msg available-warn mt-3"
                                                    v-if="errors?.staffNotAvailable == true">
                                                    <v-icon>mdi-alert</v-icon> This staff is not available
                                                </p>
                                            </div>
                                            <div style="flex:1"
                                                :style="selectedServices[0]?.staff && 'margin-top:0rem'">
                                                <v-select label="Resources" variant="outlined"
                                                    class="select-input resources-input"
                                                    style="margin-top:2rem !important"
                                                    v-model="selectedServices[0].resource"
                                                    :class="selectedServices[0]?.staff && 'mt-8'"
                                                    :items="resourceOptions" item-title="displayLabel"
                                                    :disabled="resourceOptions.length <= 0"
                                                    item-value="selectedValue"></v-select>
                                            </div>
                                            <p class="warning-msg mt-3" v-if="errors?.resourceNotAvailable == true">
                                                <v-icon>mdi-alert</v-icon> This resource is not available now.
                                            </p>
                                        </div>

                                    </div>
                                </div>
                                <div v-else style="width:100%">

                                    <div v-for="(item, index) in selectedServices"
                                        class="service_list d-flex align-center justify-space-between">
                                        <div class="d-flex align-center ml-3">
                                            <div class="pink-border"
                                                :style="item?.service.service?.color && { backgroundColor: item?.service.service?.color }">
                                            </div>
                                            <div>
                                                <h2 class="mb-2 card-title">{{ item?.service?.fullName }}</h2>
                                                <p class="mb-2">{{ item.startTime }} - {{ item.endTime }}</p>
                                                <div class="d-flex align-center">
                                                    <img v-if="item?.staff?.image" :src="item.staff.image" alt=""
                                                        width="22" height="22" class="mr-3 rounded-circle" />
                                                    <div v-else class="mr-3 initial-letter">{{ item?.staff?.name.at() }}
                                                    </div>
                                                    <h4 class="mr-1">Staff :</h4>
                                                    <p class="text-transform">{{ item?.staff?.name }} </p>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="d-flex align-center ">
                                            <h2 class="item-price__">${{ item?.service.advance_pricing?.length > 0 ?
                                                item?.service?.advance_pricing[0]?.price : item?.service?.price }}</h2>
                                            <div class="d-flex flex-column ml-6">
                                                <v-icon class="icon_v_" v-ripple size="22"
                                                    @click="handleEditService(index)">mdi-pencil</v-icon>
                                                <v-icon class="icon_v_" v-ripple @click="handleRemoveService(index)"
                                                    size="22" color="#ff0000">mdi-delete</v-icon>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                                <h3 @click="() => {
                                    if (enableAddNew) {
                                        handleAddServiceClick();
                                    }
                                }" class="blue_font mt-4 mb-2" :class="!enableAddNew && 'opacity'"> <v-icon
                                        size="30">mdi-plus-circle</v-icon>
                                    Add New Service</h3>
                            </v-window-item>
                            <v-window-item value="two">
                                <v-textarea label="Internal notes (Staff visible only)" variant="outlined"
                                    class="textarea" v-model="note"></v-textarea>
                                <v-textarea label="Message for client" v-model="clientMsg" variant="outlined"
                                    class="textarea"></v-textarea>
                            </v-window-item>
                        </v-window>
                    </v-card>
                    <div class="select-service-btn-container d-flex justify-space-between">
                        <div class="mr-4 d-flex ai-c col-g1" style="flex-direction:row;">
                            <h2 style="font-size:1.8rem">${{ this.totalAmt }}</h2>
                        </div>
                        <div class="flex_w-f-col_g">

                            <!-- color="#002478" -->
                            <v-btn :loading="isSubmitting" color="indigo-darken-3" class="select-service-btn"
                                @click="bookAppointment(0)" :disabled="!enableAddNew" v-if="enableAddNew">
                                <p>
                                    Save
                                </p>
                            </v-btn>
                            <v-btn :disabled="true" variant="outlined" color="#002478" class="select-service-btn"
                                v-if="!enableAddNew">
                                <p style="color:#002478">
                                    Save
                                </p>
                            </v-btn>
                            <v-btn variant="outlined" color="#002478" class="select-service-btn"
                                @click="bookAppointment(1)" :disabled="!enableAddNew" :loading="isChecking">
                                <p style="color:#002478">
                                    Checkout
                                </p>
                            </v-btn>
                        </div>
                    </div>
                </div>
            </div>
        </v-card>
    </div>
    <template v-if="currentView == 'client-list'">
        <ClientSideBar @current-view-update="currentViewHandle" :currentViewBack="currentViewBack"
            :currentView="currentView" context="calendar" @set-client="handleAddCustomer" />
    </template>
    <template v-if="currentView == 'add-new-client'">
        <AddNewClientSideBar @current-view-update="currentViewHandle" :currentViewBack="currentViewBack"
            :currentView="currentView" context="calendar" @set-client="handleAddCustomer" />
    </template>
    <template v-if="currentView == 'services-list'">
        <ServiceSideBarNew :currentView="'services-list'" @current-view-update="currentViewHandle"
            :currentViewBack="currentViewBack" context="calendar" :handleServiceSelect="handleSelectService"
            :staff="selectedServices[0]?.staff" />
    </template>
    <template v-if="currentView == 'staff-list'">
        <StaffSideBar @current-view-update="currentViewHandle" :currentViewBack="currentViewBack"
            :currentView="currentView" context="calendar" @set-staff="handleSelectStaff"
            :availabilityObject="{ ...selectedServices[0], date }" fromView="new-appt" />
    </template>
    <template v-if="currentView == 'add-service'">
        <AddServiceSideBar @current-view-update="currentViewHandle" :currentViewBack="currentViewBack"
            :currentView="currentView" context="calendar" @set-service-card="handleAddService"
            :currentServiceIndex="selectedServices.length + 1" :currentDate="date" :allServices="selectedServices"
            :endTimeStart="endTimeStart" :updatedTimes="updatedTimes" />
    </template>
    <template v-if="currentView == 'edit-service'">
        <EditServiceSideBar @current-view-update="currentViewHandle" :currentViewBack="currentViewBack"
            :currentView="currentView" context="calendar" @set-service-card="handleEditServiceUpdate"
            :currentServiceIndex="editServiceIndex" :currentDate="date"
            :pre_service="selectedServices[editServiceIndex]" :updatedTimes="updatedTimes" />
    </template>

    <template v-else-if="currentView == 'DiscardSale'">
        <div class="side-bar-container sale-sidebar appointment-sidebar edit-item-sidebar">
            <v-card style="height:100vh">
                <div class="sidebar-card-content">
                    <div class="sidebar-card-main cancel-sale-container">
                        <div v-html="IConfirm" />
                        <div class="cancel-text-container_">
                            <h4>Discard Appointment ? </h4>
                            <p>
                                If you discard this appointment, you will lose all selected data. Are you sure you want
                                to proceed?
                            </p>
                        </div>
                    </div>
                </div>
            </v-card>
            <div class="select-service-btn-container" style="bottom:0">
                <v-btn @click="() => { currentView = 'null' }" color="#002478" class="select-service-btn"
                    variant="outlined">
                    <p class="delete_text" style="color:rgb(0, 36, 120)">
                        Go Back
                    </p>
                </v-btn>
                <v-btn @click="() => {
                    $emit('update:sidebar-view', null);
                }" color="#002478" class="select-service-btn">
                    <p>
                        Discard
                    </p>
                </v-btn>
            </div>
        </div>
    </template>
</template>

<script>
import ClientSideBar from '@/components/calendar/sidebar/client.vue';
import AddNewClientSideBar from '@/components/calendar/sidebar/add-new-client.vue';
import ServiceSideBar from '@/components/calendar/sidebar/service.vue';
import ServiceSideBarNew from '@/components/service/sidebar.vue';
import StaffSideBar from '@/components/calendar/sidebar/staff.vue';
import AddServiceSideBar from '@/components/calendar/sidebar/add-service.vue';
import EditServiceSideBar from '@/components/calendar/sidebar/edit-service.vue';
import { IConfirm } from '~/assets/svg/svgs';
import moment from 'moment';
import { useToasterStore } from "@/store/toaster";
import { useAppintmentStore } from "@/store/appointment";
import { useNotificationStore } from "~/store/notification";
import { useLocationStore } from '~/store/location';
const { getAvailability } = useStaff();
const { getAdvancePricingOption } = useService();

export default {
    props: {
        selectedDate: { type: String },
        selectedTime: { type: String, },
        selectedStaff: { type: Object, },
        formatedDate: { type: Function },
        updatedTimes: { type: Array }
    },
    data() {
        return {
            fetchingResources: false,
            IConfirm: IConfirm,
            loading: false,
            isSubmitting: false,
            isChecking: false,
            totalAmt: 0,
            selectedCustomer: null,
            currentView: null,
            currentViewBack: 'new-appointment',
            checkingStaffAvailability: false,
            tab: null,
            note: '',
            clientMsg: '',
            showCalendar: false,
            date: new Date(),
            timeSlots: ["12:00 AM", "12:10 AM", "12:20 AM", "12:30 AM", "12:40 AM", "12:50 AM", "01:00 AM", "01:10 AM", "01:20 AM", "01:30 AM", "01:40 AM", "01:50 AM", "02:00 AM", "02:10 AM", "02:20 AM", "02:30 AM", "02:40 AM", "02:50 AM", "03:00 AM", "03:10 AM", "03:20 AM", "03:30 AM", "03:40 AM", "03:50 AM", "04:00 AM", "04:10 AM", "04:20 AM", "04:30 AM", "04:40 AM", "04:50 AM", "05:00 AM", "05:10 AM", "05:20 AM", "05:30 AM", "05:40 AM", "05:50 AM", "06:00 AM", "06:10 AM", "06:20 AM", "06:30 AM", "06:40 AM", "06:50 AM", "07:00 AM", "07:10 AM", "07:20 AM", "07:30 AM", "07:40 AM", "07:50 AM", "08:00 AM", "08:10 AM", "08:20 AM", "08:30 AM", "08:40 AM", "08:50 AM", "09:00 AM", "09:10 AM", "09:20 AM", "09:30 AM", "09:40 AM", "09:50 AM", "10:00 AM", "10:10 AM", "10:20 AM", "10:30 AM", "10:40 AM", "10:50 AM", "11:00 AM", "11:10 AM", "11:20 AM", "11:30 AM", "11:40 AM", "11:50 AM", "12:00 PM", "12:10 PM", "12:20 PM", "12:30 PM", "12:40 PM", "12:50 PM", "01:00 PM", "01:10 PM", "01:20 PM", "01:30 PM", "01:40 PM", "01:50 PM", "02:00 PM", "02:10 PM", "02:20 PM", "02:30 PM", "02:40 PM", "02:50 PM", "03:00 PM", "03:10 PM", "03:20 PM", "03:30 PM", "03:40 PM", "03:50 PM", "04:00 PM", "04:10 PM", "04:20 PM", "04:30 PM", "04:40 PM", "04:50 PM", "05:00 PM", "05:10 PM", "05:20 PM", "05:30 PM", "05:40 PM", "05:50 PM", "06:00 PM", "06:10 PM", "06:20 PM", "06:30 PM", "06:40 PM", "06:50 PM", "07:00 PM", "07:10 PM", "07:20 PM", "07:30 PM", "07:40 PM", "07:50 PM", "08:00 PM", "08:10 PM", "08:20 PM", "08:30 PM", "08:40 PM", "08:50 PM", "09:00 PM", "09:10 PM", "09:20 PM", "09:30 PM", "09:40 PM", "09:50 PM", "10:00 PM", "10:10 PM", "10:20 PM", "10:30 PM", "10:40 PM", "10:50 PM", "11:00 PM", "11:10 PM", "11:20 PM", "11:30 PM", "11:40 PM", "11:50 PM"],
            attributes: [
                {
                    key: 'today',
                    dates: new Date(),
                    highlight: true,
                    highlight: {
                        color: 'rgb(0, 36, 120)',
                        fillMode: 'light',
                    }
                }
            ],
            errors: {
                setupTime: false,
                processingTime: false,
                finishTime: false,
                serviceNotAssigned: false,
                staffNotAvailable: false,
                resourceNotAvailable: false,
            },
            selectedServices: ref([{
                service: null,
                staff: null,
                startTime: null,
                endTime: null,
                resource: null,
                setupTime: null,
                processingTime: null,
                finishTime: null
            }]),
            resourceOptions: [],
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
            enableAddNew: false,
            toasterStore: useToasterStore(),
            apptStore: useAppintmentStore(),
            notificationStore: useNotificationStore(),
            editServiceIndex: -1,
            locationStore: useLocationStore(),
        }
    },
    components: {
        ClientSideBar,
        AddNewClientSideBar,
        ServiceSideBar,
        StaffSideBar,
        AddServiceSideBar,
        EditServiceSideBar,
        ServiceSideBarNew
    },
    methods: {
        async bookAppointment(status) {
            const { createAppointment, updateAppointment } = useAppointment();
            var data = {
                "location_id": this.locationStore.locationId ?? 1,
                "customer_id": this.selectedCustomer ? this.selectedCustomer.id : null,
                "customer_type": this.selectedCustomer ? 1 : 2,
                "booking_date": moment(this.date).format('YYYY/MM/DD'),
                "booked_by": 0,
                "amount": this.totalAmt,
                services: [],
                internalNote: this.note,
                clientNote: this.clientMsg
            }

            this.selectedServices.map(el => {
                let newPrice = 0;
                if (el.service.advance_pricing.length > 0) {
                    newPrice = el.service.advance_pricing[0].price;
                } else {
                    newPrice = el.service.price;
                }
                var obj = {
                    "staff_id": el.staff.id,
                    "resource_id": el.resource,
                    "price": newPrice,
                    "has_processing_time": el.service.advance_pricing.length > 0 ? el.service.advance_pricing[0].has_processing_time : el.service.has_processing_time,
                    "durtion": el.service.advance_pricing.length > 0 ? el.service.advance_pricing[0].duration : el.service.duration,
                    "processing_time": el.processingTime ? el.processingTime : 0,
                    "date": moment(this.date).format('YYYY/MM/DD'),
                    "start_time": moment(el.startTime, 'hh:mm A').format('HH:mm'),
                    "end_time": moment(el.endTime, 'hh:mm A').format('HH:mm'),
                    "setup_time": el.setupTime ? el.setupTime : 0,
                    "finish_time": el.finishTime ? el.finishTime : 0,
                    "buffer_time": 0,
                    "buffer_time_type": 1
                }

                if (el.service.pricing_option_id) {
                    obj.pricing_option_id = el.service.pricing_option_id;
                    obj.service_id = el.service.service_id;
                } else {
                    obj.pricing_option_id = el.service.id;
                    obj.service_id = el.service.service_id;
                }
                data.services.push(obj);
            })
            if (status == 1) { this.isChecking = true }
            else { this.isSubmitting = true; }
            var res = await createAppointment(data);
            if (res.status == true) {
                this.isSubmitting = false;
                this.toasterStore.success({ text: "Appointment Created!" });
                this.notificationStore.fetchNotifications();
                if (status == 0) {
                    this.$emit('update:sidebar-view', '1')
                } else {
                    this.isChecking = false;
                    this.apptStore.action = 'checkout-appt';
                    this.apptStore.apptDetails = res.appointment;
                    navigateTo({ path: '/quick-sale' });
                }
            } else {
                // this.loading = false;
                this.toasterStore.error({ text: "Something went wrong!" });
                //alert('Something went wrong!');
            }
            this.isChecking = false;
        },
        handleAddCustomer(params) {
            if (params) {
                this.selectedCustomer = params;
            }
        },
        handleAddService(data) {
            this.selectedServices.push(data);
            this.currentView = 'new-appointment';
        },
        currentViewHandle(params) {
            this.currentView = params;
        },
        handleDateClick({ date }) {
            this.date = date
            this.showCalendar = false;
        },
        handleSelectService(data) {
            this.selectedServices[0].service = data;
            this.selectedServices[0].setupTime = parseInt(data.setup_time);
            this.selectedServices[0].processingTime = parseInt(data.processing_time);
            this.selectedServices[0].finishTime = parseInt(data.finish_time);
            this.selectedServices[0].endTime = moment(this.selectedServices[0].startTime, 'h:mm:ss A').add(data.duration, 'minutes').format('hh:mm A');
        },
        handleSelectStaff(data) {
            this.selectedServices[0].staff = data;
        },
        handleEditService(index) {
            this.editServiceIndex = index;
            this.currentView = 'edit-service';
        },
        handleEditServiceUpdate(data) {
            this.selectedServices[this.editServiceIndex] = data;
            this.currentView = 'new-appointment';
        },
        handleRemoveService(index) {
            this.selectedServices = this.selectedServices.filter((el, i) => i != index);
        },
        async fetchResources() {
            if (this.fetchingResources) return;
            this.fetchingResources = true;
            if (this.date && this.selectedServices[0].startTime && this.selectedServices[0].endTime && this.selectedServices[0].service) {
                const { getAppointmentResources } = useAppointment();
                const res = await getAppointmentResources({
                    "service_id": this.selectedServices[0].service.service_id,
                    "date": moment(this.date).format('YYYY/MM/DD'),
                    "start_time": moment(this.selectedServices[0].startTime, 'hh:mm A').format('HH:MM'),
                    "end_time": moment(this.selectedServices[0].endTime, 'hh:mm A').format('HH:MM')
                })
                var options = [];
                var resource = null;
                if (res.data.length > 0) {
                    res.data?.map(el => {
                        if (el.id == this.selectedServices[0].resource) {
                            resource = this.selectedServices[0].resource;
                        }
                        options.push({
                            displayLabel: el.resource.name,
                            selectedValue: parseInt(el.resource.id),
                            available: el.isAvailable
                        })
                    })
                }
                this.selectedServices[0].resource = resource;
                this.resourceOptions = options;
            }
            this.fetchingResources = false;
        },
        calculateEndTime() {
            if (this.selectedServices[0] == null) {
                return;
            }
            if (this.selectedServices[0]?.service?.has_processing_time == 1) {
                // Parse the start time using moment
                const startTimeMoment = moment(this.selectedServices[0]?.startTime, 'hh:mm A');

                // Initialize total duration with zero
                let totalDuration = moment.duration(0, 'minutes');

                // Add setup duration if not null
                if (this.selectedServices[0]?.setupTime !== null) {
                    const setupMinutes = parseInt(this.selectedServices[0]?.setupTime); // Extract numeric part
                    totalDuration.add(moment.duration(setupMinutes, 'minutes'));
                }

                // Add processing duration if not null
                if (this.selectedServices[0]?.processingTime !== null) {
                    const processingMinutes = parseInt(this.selectedServices[0]?.processingTime); // Extract numeric part
                    totalDuration.add(moment.duration(processingMinutes, 'minutes'));
                }

                // Add finish duration if not null
                if (this.selectedServices[0]?.finishTime !== null) {
                    const finishMinutes = parseInt(this.selectedServices[0]?.finishTime); // Extract numeric part
                    totalDuration.add(moment.duration(finishMinutes, 'minutes'));
                }

                // // Calculate end time
                const endTimeMoment = startTimeMoment.clone().add(totalDuration);

                // // Format end time as 'hh:mm A'
                const endTimeFormatted = endTimeMoment.format('hh:mm A');
                this.selectedServices[0].endTime = endTimeFormatted;
            }
        },
        enableAddServiceBtn() {
            if (this.selectedServices.length > 1) {
                this.enableAddNew = true;
                return;
            }
            //if all fields are selected then enable add service button
            if (this.selectedServices[0].startTime && this.selectedServices[0].endTime && this.date && this.selectedServices[0].service && this.selectedServices[0].staff) {
                if (this.selectedServices[0].service.has_processing_time == 1) {
                    if (this.selectedServices[0].setupTime && this.selectedServices[0].processingTime && this.selectedServices[0].finishTime) {
                        this.enableAddNew = true;
                    } else {
                        this.enableAddNew = false;
                    }
                } else {
                    this.enableAddNew = true
                }
            } else {
                this.enableAddNew = false;
            }
        },
        handleAddServiceClick() {
            this.currentView = 'add-service'
        },
        async checkAvailability() {
            if (this.checkingStaffAvailability) return;
            this.checkingStaffAvailability = true;
            if (this.date && this.selectedServices[0].startTime && this.selectedServices[0].endTime && this.selectedServices[0].staff) {
                var obj = {
                    service_id: this.selectedServices[0].service?.service_id,
                    staff: this.selectedServices[0].staff?.id,
                    start_time: this.selectedServices[0].startTime,
                    end_time: this.selectedServices[0].endTime,
                    date: moment(this.date).format('YYYY-MM-DD')
                }
                var res = await getAvailability(obj || {});
                this.errors.serviceNotAssigned = this.selectedServices[0].service ? !res.provide : false;
                this.errors.staffNotAvailable = this.selectedServices[0].staff ? !res.working : false;
            }
            this.checkingStaffAvailability = false;
        },
        clearAppt() {
            if (this.selectedServices.length > 1 || this.selectedServices[0].service || this.selectedServices[0].staff || this.selectedServices[0].resource) {
                this.currentView = 'DiscardSale';
            } else {
                this.$emit('update:sidebar-view', null)
            }
        },
        formatedDateSingle() {
            return moment(this.date).format('dddd MMM DD YYYY')
        },
        async checkAdvancePricing() {
            if (this.selectedServices[0].service && this.selectedServices[0].staff) {
                var obj = {
                    service_id: this.selectedServices[0].service?.service_id,
                    staff_id: this.selectedServices[0].staff?.id,
                }
                var res = await getAdvancePricingOption(obj || {});
                if (res.data.length > 0) {
                    this.selectedServices[0].service.advance_pricing = res.data;
                    this.selectedServices[0].setupTime = parseInt(res.data[0].setup_time);
                    this.selectedServices[0].processingTime = parseInt(res.data[0].processing_time);
                    this.selectedServices[0].finishTime = parseInt(res.data[0].finish_time);
                    this.selectedServices[0].endTime = moment(this.selectedServices[0].startTime, 'h:mm:ss A').add(res.data[0].duration, 'minutes').format('hh:mm A');
                } else {
                    this.selectedServices[0].service.advance_pricing = [];
                }
            }
        },
    },
    computed: {
        startTimeValue() {
            return this.selectedServices[0].startTime;
        },
        endTimeValue() {
            return this.selectedServices[0].endTime;
        },
        service() {
            return this.selectedServices[0].service
        },
        setupTime() {
            return this.selectedServices[0].setupTime
        },
        processingTime() {
            return this.selectedServices[0].processingTime
        },
        finishTime() {
            return this.selectedServices[0].finishTime
        },
        staff() {
            return this.selectedServices[0].staff
        }
    },
    watch: {
        startTimeValue: {
            handler: function (newValue, oldValue) {
                if (this.selectedServices[0].service) {
                    this.selectedServices[0].endTime = moment(this.selectedServices[0].startTime, 'hh:mm A').add(this.selectedServices[0].service.duration, 'minutes').format('hh:mm A');
                } else {
                    this.selectedServices[0].endTime = moment(this.selectedServices[0].startTime, 'hh:mm A').add('10', 'minutes').format('hh:mm A');
                }
                this.fetchResources();
                this.checkAvailability();
                this.calculateEndTime();
                this.enableAddServiceBtn();
            },
        },
        endTimeValue: {
            handler: function (newValue, oldValue) {
                this.fetchResources();
                this.checkAvailability();
                this.enableAddServiceBtn();
            },
        },
        service: {
            handler: function (newValue, oldValue) {
                this.fetchResources();
                this.enableAddServiceBtn();
                this.checkAvailability();
                this.checkAdvancePricing();
            },
        },
        setupTime: {
            handler: function (newValue, oldValue) {
                this.calculateEndTime();
                this.enableAddServiceBtn();
            },
        },
        processingTime: {
            handler: function (newValue, oldValue) {
                this.calculateEndTime();
                this.enableAddServiceBtn();
            },
        },
        finishTime: {
            handler: function (newValue, oldValue) {
                this.calculateEndTime();
                this.enableAddServiceBtn();
            },
        },
        staff: {
            handler: function (newValue, oldValue) {
                this.enableAddServiceBtn();
                this.checkAvailability();
                this.checkAdvancePricing();
            },
        },
        date: {
            handler: function (newValue, oldValue) {
                this.enableAddServiceBtn();
                this.fetchResources();
                this.checkAvailability();
            },
        },
        selectedServices: {
            handler: function (n, o) {
                var total = 0;
                this.selectedServices?.map(el => {
                    if (el.service) {
                        if (el.service.advance_pricing?.length > 0) {
                            total += parseFloat(el.service.advance_pricing[0].price);
                        } else {
                            total += parseFloat(el.service.price);
                        }
                    }
                })
                this.totalAmt = parseFloat(total).toFixed(2);
            },
            deep: true
        }
    },
    mounted() {
        if (this.selectedDate) {
            this.date = moment(this.selectedDate);
        }
        if (this.selectedTime) {
            this.selectedServices[0].startTime = this.selectedTime;
            this.selectedServices[0].endTime = moment(this.selectedTime, 'hh:mm A').add('10', 'minutes').format('hh:mm A');
        } else {
            let currentMins = moment().format('mm');
            let currentTime = moment().add((10 - currentMins % 10), 'minutes');
            this.selectedServices[0].startTime = currentTime.format('hh:mm A');
            this.selectedServices[0].endTime = currentTime.add('10', 'minutes').format('hh:mm A');
        }
        if (this.selectedStaff) {
            this.selectedServices[0].staff = this.selectedStaff;
        }
        if (this.apptStore.action == 'book-again') {
            this.date = moment();
            this.selectedCustomer = this.apptStore.apptDetails.customer;
            this.note = this.apptStore.apptDetails?.internalNote;
            this.clientMsg = this.apptStore.apptDetails?.clientNote;
            this.selectedServices = [];
            this.apptStore.apptDetails?.appointment_services?.map(el => {
                var service = {};
                service.fullName = el.service.name;
                service.duration = el.durtion;
                service = { ...service, ...el };

                var startTime = moment(el.start_time, 'HH:mm:ss').format('hh:mm A');
                var endTime = moment(el.end_time, 'HH:mm:ss').format('hh:mm A');
                this.selectedServices.push({
                    service: service,
                    staff: el.staff,
                    startTime: startTime,
                    endTime: endTime,
                    setupTime: parseInt(el.setup_time),
                    processingTime: parseInt(el.processing_time),
                    finishTime: parseInt(el.finish_time),
                    resource: el.resource_id ? parseInt(el.resource_id) : null
                });
            })
            this.apptStore.action = '';
            this.apptStore.apptDetails = null;
        }
    }
}
</script>

<style scoped src="../../../pages/new-appointment.css" />
<style scoped src="../../../assets/css/calendar.css" />
<style scoped>
.using-flex {
    display: flex;
    flex-direction: column;
    width: 100%;
}

.using-flex.align-start {
    align-items: flex-start
}

.select-input {
    min-height: 6rem;
    max-height: 100%;
}

:deep(.v-select__selection-text) {
    font-size: 1.4rem !important;
    display: flex;
    align-items: center;
}

.initial-letter {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background-color: var(--primary-color);
    color: white;
    text-transform: uppercase;
}

.staff-n {
    text-transform: uppercase;
    font-size: 1.3rem;
    font-weight: 700;
    width: 3rem;
    height: 3rem;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background-color: #002478;
    color: white;
}

.selected_customer {
    top: 9rem
}

.service-text-container h6 {
    font-size: 1.3rem !important;
    text-transform: capitalize;
}

.image-container {
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 2rem;
}

.image-container img {
    width: 3.5rem;
    height: 3.5rem;
}

:deep(.v-btn__content) {
    font-size: 1.2rem;
    font-weight: 600;
}

.v-tabs--density-default {
    margin-top: 3rem !important;
    margin-bottom: 1.5rem !important;
}

.flex_w-f-col_g {
    display: flex;
    width: 100%;
    column-gap: 1rem;
}

.select-service-btn {
    flex: 1 !important
}

.v-btn__content p {
    font-size: 1rem;
}

.service_list {
    margin-right: .2rem !important;
    margin-left: .2rem !important;
    position: relative;
    overflow: hidden;
}

.pink-border {
    position: absolute;
    left: 0;
    top: 0;
    width: 0.8rem;
    height: 100%;
    border-radius: 0px;
}

.client-view- {
    width: 95%;
}

.buttons-container {
    column-gap: 1rem;
}

.icon_v_ {
    padding: 2rem;
    border-radius: 5rem;
}

.confirmed-appointment {
    background: #47C43C;
    padding: 2rem 1.2rem;
    color: #fff;
    padding-bottom: 4rem;
}

.date-picker-faded_ {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 12
}

.popUp-appointment {
    background-color: #fff;
    position: absolute;
    right: 0;
    top: 5.7rem;
    z-index: 111;
    right: 2rem;
    width: 12rem;
    padding: .2rem;
    border-radius: .5rem;
    filter: drop-shadow(0px 1px 8px rgba(0, 0, 0, 0.40));
}

.popUp-appointment h5 {
    color: #566A7F;
    font-size: 1rem;
    font-weight: 500;
    padding: .5rem;
}

.opacity {
    opacity: .5;
}

.customer_name+p,
.customer_name {
    color: #404453;
}

.staff-name- {
    font-size: 1.4rem;
    font-weight: 400;
}

.client-letter-container {
    color: white !important;
    background-color: var(--primary-color);
    width: 4rem;
    height: 4rem;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 10rem;
    margin-right: 1rem;
    text-transform: uppercase;
}

.client-letter-container img {
    width: 3.5rem;
    height: 3.5rem;
}

.client-img {
    width: 4rem !important;
    height: 4rem !important;
}

.client-letter- {
    font-size: 1.4rem;
}

@media (max-width:950px) {
    .side-bar-container {
        z-index: 1000;
    }

    .isMobile_class {
        flex-direction: column !important;
    }

    .isMobile_class>div {
        margin-top: 1.5rem;
        width: 100%;
    }

    :deep(.v-select__selection-text) {
        font-size: 1.2rem !important;
    }

    .staff-name- {
        font-size: 1.2rem;
    }

    .service-text-container h6 {
        font-size: 1.1rem !important;
    }

    :deep(.v-btn__content) {
        font-size: 1rem;
        letter-spacing: normal;
    }

    .select-customer-fz {
        font-size: 1rem;
    }

    .icon_v_ {
        padding: 1.5rem .5rem;
    }
}

.red-border .v-input--selection-controls__input {
    border-color: red;
}
</style>

<style scoped>
.select-service-btn-container {
    flex-direction: row !important;
    column-gap: 1rem;
    position: absolute;
    left: 0;
    right: 0;
    bottom: 10.5rem;
    z-index: 6500;
}

.select-service-btn {
    flex: 1;
}

.sidebar-card-content {
    height: 100%;
}

.cancel-sale-container {
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}

.cancel-text-container_ h4 {
    color: #002478;
    font-size: 1.8rem;
    text-align: center;
    margin-top: 2rem;
}

.cancel-text-container_ p {
    color: #566A7F;
    font-size: 1.4rem;
    text-align: center;
    margin-top: .5rem;
}

.selected-staff {
    transition: all 300ms ease;
    border-radius: 4px;
    min-height: 5.8rem;
    max-height: 5.8rem !important;
    display: flex;
    align-items: center;
}

.staff-content-box {
    width: 100%;
    text-transform: capitalize;
}

.selected-staff label {
    top: -10px;
    left: 12px;
    font-size: 1.2rem;
    background: #fff;
    padding: 0 6px;
    color: #9794a4;
}

.selected-staff.active {
    border: 0.5px solid #0005 !important;
}

.selected-staff.active:hover {
    border: 0.5px solid #000 !important;
}

@media (max-width:950px) {
    .selected-staff {
        padding: 0 1rem !important;
        min-height: 5.3rem
    }

    .selected-staff label {
        top: -12.5px;
    }
}
</style>