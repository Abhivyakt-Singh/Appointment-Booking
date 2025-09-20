<template>
    <div class="side-bar-container appointment-sidebar">
        <v-card>
            <div :style="`background-color:${getColor(appointment)}`" class="confirmed-appointment d-block">
                <div class="d-flex align-center justify-space-between mb-1">
                    <v-icon @click="clearAppt()" icon="mdi-close" size="24" color="#fff"></v-icon>
                    <p class="card-title-text" style="color:#fff">
                        {{ appointment?.statuses?.id == 1 ? 'Confirmed' : appointment?.statuses?.id == 2 ? "Finished" : appointment?.statuses?.id == 3 ? "No Show" : appointment?.statuses?.id == 4 ? 'Cancelled' : 'Failed' }}
                    </p>
                    <p class="edit-btn"
                        :style="!(isPermissionGrantHandler('edit_status_own_appointmen') || isPermissionGrantHandler('edit_status_other_appointment')) ? 'opacity: 0' : 'opacity: 1'"
                        @click="() => {
                            if (isPermissionGrantHandler('edit_status_own_appointmen') || isPermissionGrantHandler('edit_status_other_appointment')) {
                                appointment?.statuses?.id == 4 ? null : toggleAppointmentPopUp()
                            }
                        }">
                        <v-icon icon="mdi-dots-horizontal" size="26" color="#fff" />
                    </p>
                    <div v-if="showAppointmentPopUp" ref="popup" class="popUp-appointment">
                        <h5 style="color: #EE0101;" v-ripple @click="currentViewHandle('cancelSale')"
                            v-if="appointment?.statuses?.id == 1">
                            Cancel Appointment
                        </h5>
                        <h5 style="color: #FAA934;" v-ripple @click="currentViewHandle('noShowSale')"
                            v-if="appointment?.statuses?.id == 2">
                            Mark as No-show
                        </h5>
                        <h5 v-ripple @click="handleAppointmentStatusChange(2)" v-if="appointment?.statuses?.id == 3">
                            Undo No-show
                        </h5>
                    </div>
                </div>
                <div class="d-flex justify-center">
                    <p class="mr-6">ID : {{ appointment?.appointment_id }} </p>
                    <p>Created by {{ appointment.booked_by == 0 ? 'Admin' : appointment.booked_by == 1 ? 'Web' : 'App' }}</p>
                </div>
            </div>
            <div class="sidebar-card-content">
                <div class="sidebar-card-main">
                    <div v-if="loading">
                        <div class="skeleton skeleton-text skeleton-text__body" v-for="n in 12" :key="n" />
                    </div>
                    <div v-ripple v-if="!selectedCustomer" @click="currentViewHandle('client-list')"
                        class="select_customer">
                        <v-icon size="30">mdi-account-multiple</v-icon>
                        <p class="select-customer-fz">Select Customer or leave empty for walkin</p>
                        <v-icon size="30">mdi-plus-circle</v-icon>
                    </div>
                    <div v-else v-ripple class="selected_customer select_customer d-flex mb-2">
                        <div class="selected_customer_in">
                            <div class="upper-sect">
                                <div @click="currentViewHandle('client-list')" class="d-flex align-center client-view-">

                                    <img 
                                        :class="`${isPermissionGrantHandler('view_contact_details') ? 'scaled' : ''}`"
                                        v-if="selectedCustomer?.image" :src="selectedCustomer?.image"
                                        class="mr-5 profile-img" alt="" height="50" width="50"
                                        :style="isPermissionGrantHandler('view_contact_details') ? 'top: 30px' : 'top: 0px'" 
                                    />

                                    <div :class="`${isPermissionGrantHandler('view_contact_details') ? 'scaled' : ''}`"
                                        class="initials-let mr-5 profile-img" v-else-if="!selectedCustomer?.image"
                                        :style="isPermissionGrantHandler('view_contact_details') ? 'top: 30px' : 'top: 0px'">
                                        {{ selectedCustomer?.name?.at() }}
                                    </div>

                                    <div
                                        :class="`${isPermissionGrantHandler('view_contact_details') ? 'shifted' : ''}`">
                                        <h3>{{ selectedCustomer?.name }}</h3>
                                        <p v-if="isPermissionGrantHandler('view_contact_details')">{{ selectedCustomer?.email}}</p>
                                    </div>
                                </div>
                                <v-icon size="20" @click="selectedCustomer = null; enableSaveBtnUpdate()" class="close-btn-selected-customer">mdi-close</v-icon>
                            </div>
                            <div :class="`${isPermissionGrantHandler('view_contact_details') ? 'shifted' : ''}`"
                                v-if="isPermissionGrantHandler('view_contact_details')" class="lower-sect">
                                <div class="action-btns">
                                    <nuxt-link class="action-btn-container" :to="'tel:' + selectedCustomer.phone">
                                        <div class="action-btn"><v-icon icon="mdi-phone" size="20" color="#002478" /></div>
                                        <span>Call </span>
                                    </nuxt-link>
                                    <nuxt-link class="action-btn-container" :to="'sms:' + selectedCustomer.phone">
                                        <div class="action-btn"><v-icon icon="mdi-message-processing" size="20" color="#002478" /></div>
                                        <span>Text</span>
                                    </nuxt-link>
                                    <nuxt-link class="action-btn-container" :to="'mailto:' + selectedCustomer.email">
                                        <div class="action-btn"><v-icon icon="mdi-email" size="20" color="#002478" /></div>
                                        <span>Email</span>
                                    </nuxt-link>
                                </div>
                            </div>
                        </div>
                    </div>
                    <v-card
                        :class="`tabs ${isPermissionGrantHandler('view_contact_details') ? '' : 'neg-mar'} ${selectedCustomer ? 'mr-adj' : ''}`">
                        <v-tabs v-model="tab">
                            <v-tab value="one">Appointment</v-tab>
                            <v-tab value="two">Notes & Info</v-tab>
                        </v-tabs>
                        <v-window v-model="tab">
                            <v-window-item value="one" class="using-flex  align-start">
                                <h2 @click="showCalendar = !showCalendar" class="blue_font">{{ formattedDate }}
                                    <v-icon>mdi-chevron-right</v-icon>
                                </h2>
                                <VCalendar :attributes='attributes' @dayclick="handleDateClick" v-model="date"
                                    v-if="showCalendar" :is-dark="false" mode="date" style="
                                position:absolute;
                                z-index:1111;
                                left:0;
                                max-width:26.5rem;
                                top:3rem;
                                " />
                                <div v-if="showCalendar" class="date-picker-faded_"
                                    @click="showCalendar = !showCalendar" />
                                <div v-if="selectedServices.length == 1" class="using-flex">
                                    <div v-if="!selectedServices[0].service"
                                        @click="currentViewHandle('services-list')">
                                        <v-select label="Select Service" variant="outlined" class="select-input service-selectbar" disabled />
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
                                                From ${{ selectedServices[0]?.service?.advance_pricing?.length > 0 ?
                                                    selectedServices[0]?.service?.advance_pricing[0]?.price :
                                                selectedServices[0]?.service?.price }}
                                                <v-icon icon="mdi-menu-right" size="22" color="#757D8A" />
                                            </p>
                                        </div>
                                    </div>
                                    <p class="warning-msg mt-3"
                                        v-if="(selectedServices[0]?.service?.advance_pricing?.length > 0) && (appointment?.appointment_services[0]?.service?.price_options[0]?.price != selectedServices[0].service.advance_pricing[0]?.price)">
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
                                            v-model="selectedServices[0].endTime"
                                            :items="endTimeStart(selectedServices[0].startTime, timeSlotsFun(updatedTimes?.[0]?.time, updatedTimes?.[updatedTimes?.length - 1]?.time))"
                                            :disabled="selectedServices[0].service.has_processing_time == 1 || !selectedServices[0].service"></v-select>
                                    </div>
                                    <div class="input-container mtInput isMobile_class"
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
                                                    class="select-input service-selectbar"></v-select>
                                            </div>
                                            <div style="flex:1 !important;max-width: calc(50% - .5rem);" v-else>

                                                <div @click="currentViewHandle('staff-list')"
                                                    class="selected-staff position-relative active">
                                                    <label>Staff</label>
                                                    <div
                                                        class="d-flex align-center justify-space-between staff-content-box">
                                                        <div class="d-flex align-center">
                                                            <img v-if="selectedServices[0]?.staff?.image"
                                                                :src="selectedServices[0]?.staff?.image" alt=""
                                                                class="rounded-circle staff-image" width="30"
                                                                height="30" />
                                                            <div v-if="!selectedServices[0]?.staff?.image"
                                                                class="staff-n staff-image">{{
                                                                selectedServices[0]?.staff.name.at() }}</div>
                                                            <h3 class="ml-2" style="text-transform: capitalize;">{{
                                                                selectedServices[0]?.staff.name }}</h3>
                                                        </div>
                                                        <v-icon size="22" color="#7a7a7a">mdi-menu-right</v-icon>
                                                    </div>
                                                </div>
                                                <p class="warning-msg mt-3 available-warn"
                                                    v-if="errors?.staffNotAvailable == true">
                                                    <v-icon>mdi-alert</v-icon> This staff is not available
                                                </p>
                                            </div>
                                            <div style="flex:1 !important"
                                                :style="selectedServices[0]?.staff && 'margin-top:0rem'">
                                                <v-select label="Resources" variant="outlined" class="select-input"
                                                    v-model="selectedServices[0].resource" :items="resourceOptions"
                                                    :disabled="resourceOptions.length <= 0"
                                                    v-change="enableSaveBtnUpdate()" item-title="displayLabel"
                                                    item-value="selectedValue"></v-select>
                                            </div>
                                            <p class="warning-msg mt-3" v-if="errors?.resourceNotAvailable == true">
                                                <v-icon>mdi-alert</v-icon> This resource is not available now.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <div v-else class="using-flex">
                                    <div v-for="(   item, index   ) in selectedServices   "
                                        class="service_list d-flex align-center justify-space-between">
                                        <div class="d-flex align-center  ml-3">
                                            <div class="pink-border"
                                                :style="item?.service.service?.color && { backgroundColor: item?.service.service?.color }">
                                            </div>
                                            <div>
                                                <h2 class="mb-2 card-title">{{ item?.service?.fullName }}</h2>
                                                <p class="mb-2">{{ item.startTime }} - {{ item.endTime }}</p>
                                                <div class="d-flex align-center">
                                                    <img v-if="item?.staff?.image" :src="item?.staff?.image" alt=""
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
                                }" class="blue_font mt-5 mb-8"> <v-icon size="30">mdi-plus-circle</v-icon>
                                    Add New Service</h3>
                            </v-window-item>
                            <v-window-item value="two">
                                <v-textarea label="Internal notes (Staff visible only)" variant="outlined"
                                    class="textarea" v-model="note" @input="enableSaveBtnUpdate"></v-textarea>
                                <v-textarea label="Message for client" v-model="clientMsg" variant="outlined"
                                    class="textarea" @input="enableSaveBtnUpdate"></v-textarea>
                            </v-window-item>
                        </v-window>
                    </v-card>
                </div>
            </div>
        </v-card>
        <div class="select-service-btn-container d-flex justify-space-between">
            <div class="col-g1">
                <small style="font-size:1.2rem">Total </small>
                <h2 style="font-size:1.6rem">${{ this.totalAmt }}</h2>
            </div>
            <div class="flex_w-f-col_g" v-if="appointment?.isCheckout == 0 && appointment?.statuses?.id != 3">
                <v-btn color="#002478" class="select-service-btn" @click="checkoutAction()">
                    <p>
                        Checkout
                    </p>
                </v-btn>
            </div>
            <div class="flex_w-f-col_g" v-if="appointment?.isCheckout == 1">
                <v-btn color="#002478" class="select-service-btn">
                    <p>
                        Completed
                    </p>
                </v-btn>
            </div>
            <div class="flex_w-f-col_g" v-if="enableSaveBtn">
                <v-btn color="#002478" class="select-service-btn" @click="currentView = 'updateSale'">
                    <p>
                        Update
                    </p>
                </v-btn>
            </div>
            <div class="flex_w-f-col_g"
                v-if="appointment?.statuses?.id == 2 || appointment?.statuses?.id == 3 || appointment?.statuses?.id == 4">
                <v-btn color="#002478" class="select-service-btn" @click="bookAgain()">
                    <p>
                        Book Again
                    </p>
                </v-btn>
            </div>
            <div class="flex_w-f-col_g" v-if="appointment?.statuses?.id == 3">
                <v-btn color="#002478" class="select-service-btn" @click="handleAppointmentStatusChange(2)">
                    <p>
                        Undo No Show
                    </p>
                </v-btn>
            </div>
        </div>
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
            :availabilityObject="{ ...selectedServices[0], date }" fromView="edit-appt" />
    </template>
    <template v-if="currentView == 'add-service'">
        <AddServiceSideBar @current-view-update="currentViewHandle" :currentViewBack="currentViewBack"
            :currentView="currentView" context="calendar" @set-service-card="handleAddService"
            :currentServiceIndex="selectedServices.length + 1" :currentDate="date" :allServices="selectedServices"
            :updatedTimes="updatedTimes" />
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
                            <h4>Discard changes ? </h4>
                            <p>
                                are you sure to Discard changes
                            </p>
                        </div>
                    </div>
                </div>
            </v-card>
            <div class="select-service-btn-container">
                <v-btn @click="() => { currentView = 'null' }" color="#002478" class="select-service-btn"
                    variant="outlined">
                    <p class="delete_text" style="color:rgb(0, 36, 120)">
                        Go Back
                    </p>
                </v-btn>
                <v-btn @click="() => {
                    $emit('update:sidebar-view', null);
                }
                    " color="#002478" class="select-service-btn">
                    <p>
                        Discard
                    </p>
                </v-btn>
            </div>
        </div>
    </template>
    <template v-else-if="currentView == 'updateSale'">
        <div class="side-bar-container sale-sidebar appointment-sidebar edit-item-sidebar">
            <v-card style="height:100vh">
                <div class="sidebar-card-content">
                    <div class="sidebar-card-main cancel-sale-container">
                        <div v-html="IConfirm" />
                        <div class="cancel-text-container_">
                            <h4>Update Appointment ?</h4>
                            <p>
                                Are you sure to update appointment.
                            </p>
                        </div>
                    </div>
                </div>
            </v-card>
            <div class="select-service-btn-container">
                <v-btn @click="() => { currentView = 'null' }" color="#002478" class="select-service-btn"
                    variant="outlined">
                    <p class="delete_text" style="color:rgb(0, 36, 120)">
                        Go Back
                    </p>
                </v-btn>
                <v-btn @click="bookAppointment()" color="#002478" class="select-service-btn"
                    :loading="loading">
                    <template v-slot:loader>
                        <v-progress-circular indeterminate color="white" size="22" width="2.2"></v-progress-circular>
                    </template>
                    <p>
                        Update
                    </p>
                </v-btn>
            </div>
        </div>
    </template>
    <template v-else-if="currentView == 'cancelSale'">
        <div class="side-bar-container sale-sidebar appointment-sidebar edit-item-sidebar">
            <v-card style="height:100vh">
                <div class="sidebar-card-content">
                    <div class="sidebar-card-main cancel-sale-container">
                        <div v-html="IConfirm" />
                        <div class="cancel-text-container_">
                            <h4>Appointment Cancellation</h4>
                            <p>
                                Enter the reason for cancelling or suggest another date
                            </p>
                            <v-textarea label="Note For client (optional)" variant="outlined" class="textarea"
                                v-model="cancleNote"></v-textarea>
                        </div>
                    </div>
                </div>
            </v-card>
            <div class="select-service-btn-container">
                <v-btn @click="() => { currentView = 'null' }" color="#002478" class="select-service-btn"
                    variant="outlined">
                    <p class="delete_text" style="color:rgb(0, 36, 120)">
                        Go Back
                    </p>
                </v-btn>
                <v-btn @click="() => {
                    handleAppointmentStatusChange(4);
                }
                    " color="#002478" class="select-service-btn">
                    <p>
                        Cancel Appointment
                    </p>
                </v-btn>
            </div>
        </div>
    </template>
    <template v-else-if="currentView == 'noShowSale'">
        <div class="side-bar-container sale-sidebar appointment-sidebar edit-item-sidebar">
            <v-card style="height:100vh">
                <div class="sidebar-card-content">
                    <div class="sidebar-card-main cancel-sale-container">
                        <div v-html="IConfirm" />
                        <div class="cancel-text-container_">
                            <h4>Mark Appointment No Show ?</h4>
                            <p>
                                Are you sure you want to update this appointment's status to no-show!
                            </p>
                        </div>
                    </div>
                </div>
            </v-card>
            <div class="select-service-btn-container">
                <v-btn @click="() => { currentView = 'null' }" color="#002478" class="select-service-btn"
                    variant="outlined">
                    <p class="delete_text" style="color:rgb(0, 36, 120)">
                        Go Back
                    </p>
                </v-btn>
                <v-btn @click="() => {
                    handleAppointmentStatusChange(3);
                }
                    " color="#002478" class="select-service-btn">
                    <p>
                        Confirm No show
                    </p>
                </v-btn>
            </div>
        </div>
    </template>
</template>

<script>
import ClientSideBar from '@/components/calendar/sidebar/client.vue'
import AddNewClientSideBar from '@/components/calendar/sidebar/add-new-client.vue';
import ServiceSideBarNew from '@/components/service/sidebar.vue'
import ServiceSideBar from '@/components/calendar/sidebar/service.vue';
import StaffSideBar from '@/components/calendar/sidebar/staff.vue';
import AddServiceSideBar from '@/components/calendar/sidebar/add-service.vue';
import EditServiceSideBar from '@/components/calendar/sidebar/edit-service.vue';
import moment from 'moment';
import { IConfirm } from '~/assets/svg/svgs';
import { useToasterStore } from "@/store/toaster";
import { useAppintmentStore } from "@/store/appointment";
const { getAvailability } = useStaff();
const { getAdvancePricingOption } = useService();

export default {
    data() {
        return {
            IConfirm: IConfirm,
            loading: false,
            checkingAdvancePricing: false,
            fetchingResources: false,
            currentView: null,
            currentViewBack: 'new-appointment',
            date: new Date(),
            selectedCustomer: ref(null),
            storeSelectedCusomer: ref(null),
            selectedServices: ref([]),
            storeSelectedServices: ref([]),
            tab: null,
            showCalendar: false,
            showAppointmentPopUp: ref(false),
            enableAddNew: false,
            enableSaveBtn: false,
            endTimeValid: true,
            resourceOptions: [],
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
            timeSlots: ["12:00 AM", "12:10 AM", "12:20 AM", "12:30 AM", "12:40 AM", "12:50 AM", "01:00 AM", "01:10 AM", "01:20 AM", "01:30 AM", "01:40 AM", "01:50 AM", "02:00 AM", "02:10 AM", "02:20 AM", "02:30 AM", "02:40 AM", "02:50 AM", "03:00 AM", "03:10 AM", "03:20 AM", "03:30 AM", "03:40 AM", "03:50 AM", "04:00 AM", "04:10 AM", "04:20 AM", "04:30 AM", "04:40 AM", "04:50 AM", "05:00 AM", "05:10 AM", "05:20 AM", "05:30 AM", "05:40 AM", "05:50 AM", "06:00 AM", "06:10 AM", "06:20 AM", "06:30 AM", "06:40 AM", "06:50 AM", "07:00 AM", "07:10 AM", "07:20 AM", "07:30 AM", "07:40 AM", "07:50 AM", "08:00 AM", "08:10 AM", "08:20 AM", "08:30 AM", "08:40 AM", "08:50 AM", "09:00 AM", "09:10 AM", "09:20 AM", "09:30 AM", "09:40 AM", "09:50 AM", "10:00 AM", "10:10 AM", "10:20 AM", "10:30 AM", "10:40 AM", "10:50 AM", "11:00 AM", "11:10 AM", "11:20 AM", "11:30 AM", "11:40 AM", "11:50 AM", "12:00 PM", "12:10 PM", "12:20 PM", "12:30 PM", "12:40 PM", "12:50 PM", "01:00 PM", "01:10 PM", "01:20 PM", "01:30 PM", "01:40 PM", "01:50 PM", "02:00 PM", "02:10 PM", "02:20 PM", "02:30 PM", "02:40 PM", "02:50 PM", "03:00 PM", "03:10 PM", "03:20 PM", "03:30 PM", "03:40 PM", "03:50 PM", "04:00 PM", "04:10 PM", "04:20 PM", "04:30 PM", "04:40 PM", "04:50 PM", "05:00 PM", "05:10 PM", "05:20 PM", "05:30 PM", "05:40 PM", "05:50 PM", "06:00 PM", "06:10 PM", "06:20 PM", "06:30 PM", "06:40 PM", "06:50 PM", "07:00 PM", "07:10 PM", "07:20 PM", "07:30 PM", "07:40 PM", "07:50 PM", "08:00 PM", "08:10 PM", "08:20 PM", "08:30 PM", "08:40 PM", "08:50 PM", "09:00 PM", "09:10 PM", "09:20 PM", "09:30 PM", "09:40 PM", "09:50 PM", "10:00 PM", "10:10 PM", "10:20 PM", "10:30 PM", "10:40 PM", "10:50 PM", "11:00 PM", "11:10 PM", "11:20 PM", "11:30 PM", "11:40 PM", "11:50 PM"],
            note: '',
            clientMsg: '',
            cancleNote: '',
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
            errors: {
                setupTime: false,
                processingTime: false,
                finishTime: false,
                staffNotProviding: false,
                serviceNotAssigned: false,
                staffNotAvailable: false,
                resourceNotAvailable: false,
            },
            AppointmentUpdated: false,
            resource: ref(null),
            toasterStore: useToasterStore(),
            apptStore: useAppintmentStore(),
            editServiceIndex: -1,
            totalAmt: 0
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
    props: {
        showDiscard: Function,
        appointment: Object,
        updatedTimes: Array,
    },
    methods: {
        async bookAppointment() {
            const { updateAppointment } = useAppointment();
            var data = {
                "location_id": this.appointment.location_id,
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
                if (el?.service?.advance_pricing?.length > 0) {
                    newPrice = el.service.advance_pricing[0].price;
                } else {
                    newPrice = el.service.price;
                }
                var obj = {
                    "staff_id": el.staff.id,
                    "resource_id": el.resource ? el.resource : null,
                    "price": newPrice,
                    "has_processing_time": el?.service?.advance_pricing?.length > 0 ? el.service.advance_pricing[0].has_processing_time : el.service.has_processing_time,
                    "durtion": el?.service?.advance_pricing?.length > 0 ? el.service.advance_pricing[0].duration : el.service.duration,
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
            data.appointment_id = this.appointment?.appointment_id;

            this.loading = true;
            var res = await updateAppointment(data);
            if (res.status == true) {
                this.loading = false;
                this.toasterStore.success({ text: "Appointment Updated!" });
                this.$emit('update:sidebar-view', '1')
            } else {
                this.loading = false;
                this.toasterStore.error({ text: "Something went wrong!" });
            }
        },
        handleAddCustomer(params) {
            if (params) {
                this.selectedCustomer = params;
                this.enableSaveBtnUpdate();
            }
        },
        handleAddService(data) {
            this.selectedServices.push(data);
            this.enableSaveBtnUpdate();
            this.currentView = 'edit-appointment';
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
            this.currentView = 'edit-appointment';
            this.enableSaveBtnUpdate();
        },
        handleRemoveService(index) {
            this.selectedServices = this.selectedServices.filter((el, i) => i != index);
            this.enableSaveBtnUpdate();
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
                res.data.forEach(el => {
                    options.push({
                        displayLabel: el.resource.name,
                        selectedValue: parseInt(el.resource.id),
                        available: el.isAvailable
                    })
                });
                this.resourceOptions = options;
                var resource = null;
                for (let i = 0; i < this.resourceOptions.length; i++) {
                    if (this.resourceOptions[i].selectedValue == this.selectedServices[0].resource) {
                        resource = this.selectedServices[0].resource;
                    }
                }
                this.selectedServices[0].resource = resource;
            }
            this.fetchingResources = false;
        },
        calculateEndTime() {
            if (this.selectedServices[0] == null) return;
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

                // Calculate end time
                const endTimeMoment = startTimeMoment.clone().add(totalDuration);

                // Format end time as 'hh:mm A'
                const endTimeFormatted = endTimeMoment.format('hh:mm A');
                this.selectedServices[0].endTime = endTimeFormatted;
            }
        },
        enableAddServiceBtn() {
            if (this.selectedServices.length > 1) {
                this.enableAddNew = true;
                return;
            }
            // if all fields are selected then enable add service button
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
        enableSaveBtnUpdate() {
            let updated = false;
            if (this.storeSelectedCusomer != this.selectedCustomer) {
                this.enableSaveBtn = true;
                updated = true;
                return;
            }
            if (moment(this.date).format('YYYY-MM-DD') != this.appointment.date) {
                this.enableSaveBtn = true;
                updated = true;
                return;
            }
            if (this.storeSelectedServices.length != this.selectedServices.length) {
                this.enableSaveBtn = true;
                updated = true;
                return;
            }
            this.storeSelectedServices.forEach((e, index) => {
                if (e.staff.id != this.selectedServices[index].staff.id) {
                    this.enableSaveBtn = true;
                    updated = true;
                }
                if (e.startTime != this.selectedServices[index].startTime) {
                    this.enableSaveBtn = true;
                    updated = true;
                }
                if (e.endTime != this.selectedServices[index].endTime) {
                    this.enableSaveBtn = true;
                    updated = true;
                }
                if (e.service.id != this.selectedServices[index].service.id) {
                    this.enableSaveBtn = true;
                    updated = true;
                }
                if (e.resource != this.selectedServices[index].resource) {
                    this.enableSaveBtn = true;
                    updated = true;
                }
            });
            if (this.note != this.appointment.internalNote) {
                this.enableSaveBtn = true;
                updated = true;
            }
            if (this.clientMsg != this.appointment.clientNote) {
                this.enableSaveBtn = true;
                updated = true;
            }
            if (!updated) {
                this.enableSaveBtn = false;
            }
        },
        handleAddServiceClick() {
            this.currentView = 'add-service'
        },
        async checkAvailability() {
            let changes = true;
            if (moment(this.date).format('YYYY-MM-DD') == this.appointment.date && this.selectedServices[0].startTime == moment(this.appointment.appointment_services[0].start_time, 'hh:mm').format('hh:mm A') && this.selectedServices[0].endTime == moment(this.appointment.appointment_services[0].end_time, 'hh:mm').format('hh:mm A') && this.selectedServices[0].staff.id == this.appointment.appointment_services[0].staff.id) {
                changes = false;
                this.errors.serviceNotAssigned = false;
                this.errors.staffNotAvailable = false;
            }
            if (this.date && this.selectedServices[0].startTime && this.selectedServices[0].endTime && this.selectedServices[0].staff && changes) {
                var obj = {
                    service_id: this.selectedServices[0].service?.service_id,
                    staff: this.selectedServices[0].staff.id,
                    start_time: this.selectedServices[0].startTime,
                    end_time: this.selectedServices[0].endTime,
                    date: moment(this.currentDate).format('YYYY/MM/DD')
                }
                var res = await getAvailability(obj || {});
                this.errors.serviceNotAssigned = this.selectedServices[0].service ? !res.provide : false;
                this.errors.staffNotAvailable = this.selectedServices[0].staff ? !res.working : false;
            }
        },
        async checkAdvancePricing() {
            if (this.checkingAdvancePricing) return;
            this.checkingAdvancePricing = true;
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
            this.checkingAdvancePricing = false;
        },
        clearAppt() {
            if (this.enableSaveBtn) {
                this.currentView = 'DiscardSale';
            } else {
                this.$emit('update:sidebar-view', null)
            }
        },
        async handleAppointmentStatusChange(status) {
            const { updateAppointmentStatus } = useAppointment();
            updateAppointmentStatus({
                appointment_id: this.appointment.appointment_id,
                note: this.cancleNote,
                status: status
            })

            this.showAppointmentPopUp = false
            this.$emit('update:sidebar-view', '1')
        },
        bookAgain() {
            this.apptStore.action = 'book-again';
            this.apptStore.apptDetails = this.appointment;
            this.$emit('update:sidebar-view', '2')
        },
        checkoutAction() {
            this.apptStore.action = 'checkout-appt';
            this.appointment.status = this.appointment.statuses.id;
            this.apptStore.apptDetails = this.appointment;
            navigateTo({ path: '/quick-sale' });
        },
        getColor(appointment) {
            if (appointment?.statuses?.id === 1) {
                return "#47C43C"
            } else if (appointment?.statuses?.id === 2) {
                return "#F5BE18"
            } else if (appointment?.statuses?.id === 3) {
                return "#999999"
            } else if (appointment?.statuses?.id === 4) {
                return "#FE3333"
            }
        },
        toggleAppointmentPopUp() {
            this.showAppointmentPopUp = true;
        },
        handleClickOutside(event) {
            if (this.showAppointmentPopUp) {
                const popup = this.$refs.popup;
                if (popup && !popup.contains(event.target)) {
                    this.showAppointmentPopUp = false;
                }
            }
        },
    },
    computed: {
        startTimeValue() {
            return this.selectedServices[0]?.startTime;
        },
        endTimeValue() {
            return this.selectedServices[0]?.endTime;
        },
        service() {
            return this.selectedServices[0]?.service
        },
        setupTime() {
            return this.selectedServices[0]?.setupTime
        },
        processingTime() {
            return this.selectedServices[0]?.processingTime
        },
        finishTime() {
            return this.selectedServices[0]?.finishTime
        },
        staff() {
            return this.selectedServices[0]?.staff
        },
        isMobile() {
            if (typeof window !== "undefined") {
                return window.innerWidth <= 950;
            }
            return false;
        },
        formattedDate() {
            return moment(this.date).format('dddd MMM DD YYYY')
        },
    },
    watch: {
        showAppointmentPopUp(newVal) {
            if (newVal) {
                setTimeout(() => { document.addEventListener('click', this.handleClickOutside); }, 100)
            } else {
                document.removeEventListener('click', this.handleClickOutside);
            }
        },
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
                this.enableSaveBtnUpdate();
            },
        },
        endTimeValue: {
            handler: function (newValue, oldValue) {
                this.fetchResources();
                this.checkAvailability();
                this.enableAddServiceBtn();
                this.enableSaveBtnUpdate();
            },
        },
        service: {
            handler: function (newValue, oldValue) {
                this.fetchResources();
                this.enableAddServiceBtn();
                this.checkAvailability();
                this.checkAdvancePricing();
                this.enableSaveBtnUpdate();
            },
        },
        setupTime: {
            handler: function (newValue, oldValue) {
                this.calculateEndTime();
                this.enableAddServiceBtn();
                this.enableSaveBtnUpdate();
            },
        },
        processingTime: {
            handler: function (newValue, oldValue) {
                this.calculateEndTime();
                this.enableAddServiceBtn();
                this.enableSaveBtnUpdate();
            },
        },
        finishTime: {
            handler: function (newValue, oldValue) {
                this.calculateEndTime();
                this.enableAddServiceBtn();
                this.enableSaveBtnUpdate();
            },
        },
        staff: {
            handler: function (newValue, oldValue) {
                this.enableAddServiceBtn();
                this.checkAvailability();
                this.checkAdvancePricing();
                this.enableSaveBtnUpdate();
            },
        },
        date: {
            handler: function (newValue, oldValue) {
                this.enableAddServiceBtn();
                this.fetchResources();
                this.checkAvailability();
                this.enableSaveBtnUpdate();
            },
        },
        selectedServices: {
            handler: function (n, o) {
                var total = 0;
                this.selectedServices?.map(el => {
                    if (el.service.advance_pricing?.length > 0) {
                        total += parseFloat(el.service.advance_pricing[0].price);
                    } else {
                        total += parseFloat(el.service.price);
                    }
                })
                this.totalAmt = parseFloat(total).toFixed(2);
            },
            deep: true
        }
    },
    mounted() {
        if (this.appointment) {
            this.date = this.appointment?.date;
            this.selectedCustomer = this.appointment.customer;
            this.storeSelectedCusomer = this.appointment.customer;
            this.note = this.appointment?.internalNote;
            this.clientMsg = this.appointment?.clientNote;
            this.appointment?.appointment_services?.map(el => {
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
                })
                this.storeSelectedServices.push({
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
        }
    },
    beforeDestroy() {
        document.removeEventListener('click', this.handleClickOutside);
    }
}
</script>

<style scoped src="../../../pages/new-appointment.css" />
<style scoped src="../../../assets/css/calendar.css" />

<style scoped>
.edit-btn {
    border: none;
}

.selected_customer {
    top: 12.5rem;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    padding: 0.6rem 2rem;
    min-height: 6rem !important;
    height: auto;
}

.close-btn-selected-customer {
    position: absolute;
    top: 1rem;
    right: 1rem;
}

.upper-sect {
    height: 6rem;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-grow: 1;
}

.lower-sect {
    display: none;
    padding-left: 70px;
    justify-content: center;
    width: 100%;
    flex-grow: 1;
}

.tabs {
    margin-top: 3rem !important;
}

:deep(.tabs .v-tab) {
    font-size: 1.2rem;
    font-weight: 600;
}

.action-btns {
    display: flex;
    gap: 2rem;
}

.action-btn-container {
    display: flex;
    flex-direction: column;
    gap: .5rem;
    align-items: center;
}

.action-btn-container span {
    font-size: 1rem;
    color: #566a7f;
}

.action-btn {
    min-height: 3rem;
    min-width: 3rem;
    color: #002478;
    background-color: #cddcff;
    border-radius: 50%;
    display: grid;
    place-items: center;
    font-size: .5rem;
}

.staff-n {
    text-transform: uppercase;
    color: white;
    font-size: 1.3rem;
    font-weight: 700;
    border: .1rem solid #002478;
    background-color: var(--primary-color);
    width: 3rem;
    height: 3rem;
    border-radius: 50%;
    display: grid;
    place-items: center;
    padding: .05rem;
}

.tabs {
    margin-top: 2rem;
}

.v-tabs--density-default {
    margin-top: 2.5rem !important;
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

.service_list {
    margin-right: .2rem !important;
    margin-left: .2rem !important;
    position: relative;
    overflow: hidden
}

.client-view- {
    width: 100%;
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

.initials-let {
    height: 50px;
    width: 50px;
    border-radius: 50%;
    background-color: #002478;
    color: #fff;
    font-size: 1.4rem;
    display: grid;
    place-items: center;
    text-transform: uppercase;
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
    top: 7rem;
    z-index: 111;
    right: 1.2rem;
    border-radius: .7rem .3rem .7rem .7rem;
    cursor: pointer;
    filter: drop-shadow(0px 1px 8px rgba(0, 0, 0, 0.40));
}

.popUp-appointment::before {
    content: "";
    position: absolute;
    right: 0px;
    top: -7px;
    width: 0;
    border-radius: 5px;
    height: 0;
    border-left: 9px solid transparent;
    border-right: 9px solid transparent;
    border-bottom: 9px solid #fff;
}

.popUp-appointment:hover {
    background: #f1f3f5
}

.popUp-appointment:hover::before {
    border-bottom: 9px solid #f1f3f5;
}

.popUp-appointment h5:hover {
    text-decoration: underline;
}

.popUp-appointment h5 {
    color: #566A7F;
    font-size: 1.3rem;
    font-weight: 500;
    padding: 1.4rem 1rem;
}

.pink-border {
    position: absolute;
    left: 0;
    top: 0;
    width: 0.8rem;
    height: 100%;
    border-radius: 0px;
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

@media (min-width: 950px) {
    .selected_customer_in {
        display: flex;
        flex-grow: 1;
        flex-direction: column;
        align-items: flex-start;
        min-height: 6rem !important;
        height: auto;
        width: 100%;
    }

    .close-btn-selected-customer {
        position: static;
    }
}

@media (max-width:950px) {
    .profile-img {
        position: relative;
    }

    .profile-img.scaled {
        scale: 1.6;
    }

    .shifted {
        padding-left: 1rem;
    }

    .lower-sect.shifted {
        padding-left: calc(1rem + 70px);
    }

    .side-bar-container {
        z-index: 1000;
    }

    .upper-sect {
        height: auto;
        padding: 0.5rem 0 .9rem 0;
    }

    .lower-sect {
        display: flex;
    }

    .isMobile_class {
        flex-direction: column !important;
    }

    .isMobile_class div {
        width: 100%;
    }

    .select-customer-fz {
        font-size: 1rem;
    }

    .icon_v_ {
        padding: 1.5rem .5rem;
    }

    .popUp-appointment h5 {
        padding: .4rem .6rem;
    }

    .tabs {
        box-shadow: none;
        padding-bottom: 5rem;
        height: calc(100vh - 11rem);
        overflow: scroll;
        margin-top: .5rem !important;
    }

    .tabs.mr-adj {
        height: calc(100vh - 20rem);
        margin-top: 8.5rem !important;
    }

    .tabs.mr-adj.neg-mar {
        margin-top: 6rem !important;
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
    min-height: 5.65rem;
    max-height: 5.65rem !important;
    display: flex;
    align-items: center;
}

.staff-content-box {
    width: 100%;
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

.using-flex {
    display: flex;
    flex-direction: column;
    width: 100%;
}

.using-flex.align-start {
    align-items: flex-start;
    padding-bottom: 2rem;
}

@media (max-width:950px) {
    .selected-staff {
        padding: 0 1rem !important;
        min-height: 4.5rem
    }

    .selected-staff label {
        top: -12.5px;
    }

    .staff-image {
        width: 2.5rem;
        height: 2.5rem;
    }
}
</style>