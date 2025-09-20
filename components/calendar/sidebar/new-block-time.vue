<template>
    <div class="side-bar-container sidebar__bg_">
        <v-card style="height:100vh">
            <div class="sidebar-header">
                <v-icon @click="clearAppt()" icon="mdi-close" size="24" color="#566A7F"></v-icon>
                <p class="card-title-text">{{ isAddScreen ? 'New' : 'Edit' }} Block Time</p>
                <p />
            </div>
            <div class="sidebar-card-content">
                <div class="sidebar-card-main mt-2">
                    <!-- Date Picker -->
                    <InputDatePicker :selectedDate="selectedDate" @get-updated-date="handleDateClick" />
                    <!-- Staff Selection -->
                    <Select placeholder="Select Staff" :name="selectedStaff?.name" :hasImage="true"
                        @get-select="currentViewHandle('staff-list')" :url="selectedStaff?.image" />
                    <!-- Time Selection -->
                    <div class="input-container mtInput mb-4">
                        <v-select label="Start Time" variant="outlined" :items="timeSlots" v-model="startTime"></v-select>
                        <v-select label="End Time" variant="outlined" :items="timeSlots" v-model="endTime"></v-select>
                    </div>
                    <!-- Time Validation Error -->
                    <div class="mb-4" v-if="!checkTimeValid()">
                        <label style="color:red">Start Time or End Time is invalid</label>
                    </div>
                    <!-- Allow Online Booking Toggle -->
                    <div class="d-flex col-g1">
                        <CheckBox @isChecked="isChecked" :getCheckState="getCheckState" />
                        <p>Allow online booking during blocked time</p>
                    </div>
                    <!-- Description Input -->
                    <v-textarea label="Description" placeholder="Type reason" variant="outlined" v-model="reason"
                        class="mt-4" />
                </div>
            </div>
        </v-card>
        <div class="select-service-btn-container both-btn">
            <v-btn color="#002478" class="select-service-btn" @click="handleSave()">
                <p>Save</p>
            </v-btn>
        </div>
    </div>
    <!-- Staff Sidebar -->
    <template v-if="currentView == 'staff-list'">
        <StaffSideBar @current-view-update="currentViewHandle" :currentView="currentView" context="calendar"
            @set-staff="handleSelectStaff" fromView="block-time" />
    </template>
    <!-- Discard Confirmation Dialog -->
    <template v-else-if="currentView == 'DiscardSale'">
        <div class="side-bar-container sale-sidebar">
            <v-card style="height:100vh">
                <div class="sidebar-card-content">
                    <div class="sidebar-card-main cancel-sale-container">
                        <div v-html="IConfirm" />
                        <div class="cancel-text-container_">
                            <h4>Discard Block Time ?</h4>
                            <p>Are you sure to discard block time</p>
                        </div>
                    </div>
                </div>
            </v-card>
            <div class="select-service-btn-container" style="bottom:0">
                <v-btn @click="currentView = null" color="#002478" class="select-service-btn" variant="outlined">
                    <p class="delete_text" style="color:rgb(0, 36, 120)">Go Back</p>
                </v-btn>
                <v-btn @click="$emit('update:sidebar-view', null)" color="#002478" class="select-service-btn">
                    <p>Discard</p>
                </v-btn>
            </div>
        </div>
    </template>
</template>

<script setup>
import InputDatePicker from '../../reusable/input-date-picker.vue';
import StaffSideBar from '@/components/calendar/sidebar/staff.vue';
import CheckBox from "@/components/reusable/checkBox.vue";
import Select from "@/components/select/component.vue";
import { IConfirm } from '~/assets/svg/svgs';
import moment from 'moment';
import { useToasterStore } from "@/store/toaster";

const toasterStore = useToasterStore();
const { $toast } = useNuxtApp();
const selectedStaff = ref(null);
const selectedDate = ref(null);
const timeSlots = ref(["12:00 AM", "12:10 AM", "12:20 AM", "12:30 AM", "12:40 AM", "12:50 AM", "01:00 AM", "01:10 AM", "01:20 AM", "01:30 AM", "01:40 AM", "01:50 AM", "02:00 AM", "02:10 AM", "02:20 AM", "02:30 AM", "02:40 AM", "02:50 AM", "03:00 AM", "03:10 AM", "03:20 AM", "03:30 AM", "03:40 AM", "03:50 AM", "04:00 AM", "04:10 AM", "04:20 AM", "04:30 AM", "04:40 AM", "04:50 AM", "05:00 AM", "05:10 AM", "05:20 AM", "05:30 AM", "05:40 AM", "05:50 AM", "06:00 AM", "06:10 AM", "06:20 AM", "06:30 AM", "06:40 AM", "06:50 AM", "07:00 AM", "07:10 AM", "07:20 AM", "07:30 AM", "07:40 AM", "07:50 AM", "08:00 AM", "08:10 AM", "08:20 AM", "08:30 AM", "08:40 AM", "08:50 AM", "09:00 AM", "09:10 AM", "09:20 AM", "09:30 AM", "09:40 AM", "09:50 AM", "10:00 AM", "10:10 AM", "10:20 AM", "10:30 AM", "10:40 AM", "10:50 AM", "11:00 AM", "11:10 AM", "11:20 AM", "11:30 AM", "11:40 AM", "11:50 AM", "12:00 PM", "12:10 PM", "12:20 PM", "12:30 PM", "12:40 PM", "12:50 PM", "01:00 PM", "01:10 PM", "01:20 PM", "01:30 PM", "01:40 PM", "01:50 PM", "02:00 PM", "02:10 PM", "02:20 PM", "02:30 PM", "02:40 PM", "02:50 PM", "03:00 PM", "03:10 PM", "03:20 PM", "03:30 PM", "03:40 PM", "03:50 PM", "04:00 PM", "04:10 PM", "04:20 PM", "04:30 PM", "04:40 PM", "04:50 PM", "05:00 PM", "05:10 PM", "05:20 PM", "05:30 PM", "05:40 PM", "05:50 PM", "06:00 PM", "06:10 PM", "06:20 PM", "06:30 PM", "06:40 PM", "06:50 PM", "07:00 PM", "07:10 PM", "07:20 PM", "07:30 PM", "07:40 PM", "07:50 PM", "08:00 PM", "08:10 PM", "08:20 PM", "08:30 PM", "08:40 PM", "08:50 PM", "09:00 PM", "09:10 PM", "09:20 PM", "09:30 PM", "09:40 PM", "09:50 PM", "10:00 PM", "10:10 PM", "10:20 PM", "10:30 PM", "10:40 PM", "10:50 PM", "11:00 PM", "11:10 PM", "11:20 PM", "11:30 PM", "11:40 PM", "11:50 PM"]);

const startTime = ref(null);
const endTime = ref(null);
const allowBooking = ref(false);
const reason = ref('');
const currentView = ref('new-block-time');
const isAddScreen = ref(true);

const props = defineProps({
    blockTimeDetail: { type: Object },
    selectedDate: { type: String },
});
const emit = defineEmits(['update:sidebar-view']);

// Handles date selection from date picker
const handleDateClick = ({ value }) => {
    selectedDate.value = moment(value, 'dddd, MMMM DD, YYYY');
}

// Validates if start time is before end time
const checkTimeValid = () => {
    let start_time = moment(startTime.value, 'hh:mm A');
    let end_time = moment(endTime.value, 'hh:mm A');
    return start_time.isBefore(end_time);
}

// Handles clearing the appointment details and showing discard confirmation if needed
const clearAppt = () => {
    if (selectedStaff.value || reason.value) {
        currentView.value = 'DiscardSale';
    } else {
        emit('update:sidebar-view', null)
    }
}

// Handles saving the block time details
const handleSave = async () => {
    if (!checkTimeValid()) return;
    if (!startTime.value || !endTime.value) {
        toasterStore.error({ text: "Please Select Start and End Time" });
    } else if (!selectedStaff.value) {
        toasterStore.error({ text: "Please Select Staff" });
    } else {
        const obj = {
            staff_id: selectedStaff.value.id,
            date: moment(selectedDate.value).format('YYYY/MM/DD'),
            start_time: moment(startTime.value, 'hh:mm A').format('HH:mm'),
            end_time: moment(endTime.value, 'hh:mm A').format('HH:mm'),
            description: reason.value,
            isOnline: allowBooking.value ? 1 : 0
        }
        const { createBlockTime, updateBlockTime } = useblockTimeStaffHours();
        let res = null;
        if (!isAddScreen.value) {
            obj.block_time_id = props.blockTimeDetail.id;
            res = await updateBlockTime(obj);
        } else {
            res = await createBlockTime(obj);
        }

        if (res.status == true) {
            toasterStore.success({ text: !isAddScreen.value ? "Block Time Updated!" : "Block Time Added!" });
            emit('update:sidebar-view', '1') // Emit event to update calendar view
        } else {
            $toast.error(res.message);
        }
    }
}

// Handles updating the current view
const currentViewHandle = (params) => {
    currentView.value = params;
}

// Handles staff selection from staff sidebar
const handleSelectStaff = (data) => {
    selectedStaff.value = data;
}

// Handles checkbox toggle for allowing online booking
const isChecked = (e) => {
    allowBooking.value = e
}


const getCheckState = () => {
    return allowBooking.value;
}


onBeforeMount(async () => {
    if (props.blockTimeDetail) { // Edit Mode
        selectedDate.value = moment(props.blockTimeDetail.date, 'YYYY-MM-DD');
        selectedStaff.value = props.blockTimeDetail.staff;
        startTime.value = moment(props.blockTimeDetail.start_time, "HH:mm").format('hh:mm A');
        endTime.value = moment(props.blockTimeDetail.end_time, "HH:mm").format('hh:mm A');
        allowBooking.value = props.blockTimeDetail.isOnline;
        reason.value = props.blockTimeDetail.description;
        isAddScreen.value = false;
    } else { // Add Mode
        selectedDate.value = moment(props.selectedDate);
        let currentMins = moment().format('mm');
        let currentTime = moment().add((10 - currentMins % 10), 'minutes');
        startTime.value = currentTime.format('hh:mm A');
        endTime.value = currentTime.add('10', 'minutes').format('hh:mm A');
        isAddScreen.value = true;
    }
})
</script>

<style scoped src="../../../pages/new-appointment.css" />
<style scoped>
.select-service-btn-container{
    display: flex;
    flex-direction: row !important;
    gap: 1rem;
}
.select-service-btn{
    flex: 1;
}
.cancel-sale-container{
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
.cancel-text-container_ p{
    color: #566A7F;
    font-size: 1.1rem;
    text-align: center;
    margin-top: .5rem;
}
@media (max-width:950px) {
    .sidebar__bg_ {
        z-index: 1000;
    }
}
</style>