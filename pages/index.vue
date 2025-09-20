<template>
  <div class="calendar-body">
    <!-- Dropdown to create new appointment and new block time -->
    <div class="dropdown position-fixed">
      <div class="position-relative">
        <!-- Button to toggle dropdown visibility -->
        <v-btn @click="showDropdown" class="fab-icon" color="#002478" :icon="!hidePlusBtn ? 'mdi-plus' : 'mdi-close'" />
        <!-- Overlay for dropdown to hide it when clicking outside -->
        <div v-if="hidePlusBtn" class="overlay-fab-icon" @click="showDropdown">
          <!-- Dropdown content -->
          <v-card v-if="hidePlusBtn" class="mx-auto" max-width="300">
            <!-- Active link to create appointments if user has permission -->
            <v-list v-ripple
              v-if="isPermissionGrantHandler('create_own_appointment') || isPermissionGrantHandler('create_other_appointment')"
              @click="createNewAppointment">
              <NuxtLink>
                <img src="~/assets/images/setting-icons/calender_icon.png" width="22" />
                New Appointments
              </NuxtLink>
            </v-list>
            <!-- Disabled link to create appointments if user doesn't have permission -->
            <v-list v-ripple
              v-if="!isPermissionGrantHandler('create_own_appointment') && !isPermissionGrantHandler('create_other_appointment')"
              :style="`background-color:grey`">
              <NuxtLink>
                <img src="~/assets/images/setting-icons/calender_icon.png" width="22" />
                New Appointments
              </NuxtLink>
            </v-list>
            <!-- Active link to create block time if user has permission -->
            <v-list v-ripple
              v-if="isPermissionGrantHandler('create_own_time_block') || isPermissionGrantHandler('create_other_time_block')"
              @click="blockTimeDetail = undefined; appointmentProp = { date: calendarDate[0] }; sideBarView = 'new-block-time'">
              <NuxtLink>
                <img src="~/assets/images/setting-icons/clock.png" width="22" />
                New Block Time
              </NuxtLink>
            </v-list>
            <!-- Disabled link to create block time if user doesn't have permission -->
            <v-list v-ripple
              v-if="!isPermissionGrantHandler('create_own_time_block') && !isPermissionGrantHandler('create_other_time_block')"
              :style="`background-color:grey`">
              <NuxtLink>
                <img src="~/assets/images/setting-icons/clock.png" width="22" />
                New Block Time
              </NuxtLink>
            </v-list>
          </v-card>
        </div>
      </div>
    </div>

    <!-- Sticky Calendar Header to manage calendar views, staff selection, location selection, and user settings -->
    <div class="sticky-header">
      <CalendarHeader :isCalendar="true" :viewType="viewType" :changeViewType="changeViewType"
        :selectedStaff="SelectedStaff" @update:selected-staff="SelectedStaff = $event" :LocationStaffs="LocationStaffs"
        :updateSelectedDate="selectDate" :prevDate="prevDate" :nxtDate="nxtDate" :formatedDate="formatedDate"
        customStyle="padding:.5rem;margin-bottom:0;background:#fafbff;box-shadow:none"
        @update:side-bar="UpdateSideBarFun" @is-user-visible="getUserDetail" :fetchAppointments="fetchAppointments" />
    </div>

    <!-- Calendar Body to display appointments and block times -->
    <div class="calendar-main-scroll-body-card">
      <!-- Left and Right Scroll Icons for Day View  -->
      <div v-if="viewType === 'Day' && !isMobile && SelectedStaff === 0 && canScrollLeft" @click="scroll_left"
        class="icon-container__">
        <v-icon icon="mdi-chevron-left" size="22" color="#fff" ref="leftScrollIcon" />
      </div>
      <div v-if="viewType === 'Day' && !isMobile && SelectedStaff ==0  && canScrollRight && userDetailShow "
        @click="scroll_right" class="icon-container__ right__">
        <v-icon icon="mdi-chevron-right" size="22" color="#fff" />
      </div>
      


      


      <!-- Calendar view based on selected view type -->
      <div class="calendar-main-scroll-body" :class="!isMobile && 'cal_scroll_width_desk__'"
        style="background-color:#fff">
        <div class="calendar-scroll-one-time" ref="targetElement">
          <!-- Display loading spinner while fetching appointments list or appointment details -->
          <template v-if="appointmentLoading || loading || completeLoadinChecker">
            <div class="cal__loading__gl">
              <div class="loader-container">
                <v-progress-circular color="#002478" indeterminate />
              </div>
            </div>
          </template>

          <!-- Day View -->
          <div style="position:relative">
            <template v-if="viewType === 'Day'">
              <div class="calendar-staff-header">
                <div class="staff-header-block-card" />
                <template v-for="item in LocationStaffs">
                  <template v-if="SelectedStaff == 0 || SelectedStaff == item.id">
                    <template v-if="item.id != 0">
                      <CalendarStaffCard :item="item" />
                    </template>
                  </template>
                </template>
              </div>
              <div>
                <DayView :selectedStaff="SelectedStaff" :timeZone="timeZone" :endTime="endTime"
                  :updatedTimeRows="timeRows" :LocationStaffs="LocationStaffs" :haveAppointment="haveAppointment"
                  :handleAppointmentSelect="handleAppointmentSelect" :handleBlockTimeSelect="handleBlockTimeSelect"
                  :createNewAppt="createNewAppt" :haveBlockTime="haveBlockTime" :appointments="appointments"
                  :blockTime="blockTime" />
              </div>
            </template>
          </div>

          <!-- Three Day View -->
          <template v-if="viewType === 'ThreeDay'">
            <div class="calendar-staff-header">
              <div class="staff-header-block-card" />
              <!-- Date header (not staff, only name is CalendarStaffDayTimeCard, it actually displays date in the format `Tue, 07 Jan`) -->
              <template v-for="item in DatesArr">
                <CalendarStaffDayTimeCard :item="item" />
              </template>
            </div>
            <div style="position:relative">
              <ThreeDayView :staffName="LocationStaffs.filter(l => SelectedStaff == l.id)[0]?.name" :DatesArr="DatesArr"
                :haveAppointment="haveAppointment" :handleAppointmentSelect="handleAppointmentSelect"
                :handleBlockTimeSelect="handleBlockTimeSelect" :createNewAppt="createNewAppt"
                :haveBlockTime="haveBlockTime" :updatedTimeRows="timeRows" :timeZone="timeZone" :endTime="endTime"
                :appointments="appointments" :blockTime="blockTime" />
            </div>
          </template>

          <!-- Week View -->
          <template v-if="viewType === 'Week'">
            <div class="calendar-staff-header">
              <div class="staff-header-block-card" />
              <!-- Date header (not staff, only name is CalendarStaffDayTimeCard, it actually displays date in the format `Tue, 07 Jan`) -->
              <template v-for="item in DatesArr">
                <CalendarStaffDayTimeCard :item="item" />
              </template>
            </div>
            <div style="position:relative">
              <WeekView :DatesArr="DatesArr" :haveAppointment="haveAppointment"
                :handleBlockTimeSelect="handleBlockTimeSelect" :handleAppointmentSelect="handleAppointmentSelect"
                :createNewAppt="createNewAppt" :haveBlockTime="haveBlockTime" :updatedTimeRows="timeRows"
                :timeZone="timeZone" :endTime="endTime" :appointments="appointments" :blockTime="blockTime"
                :staffName="LocationStaffs.filter(l => SelectedStaff == l.id)[0]?.name" />
            </div>
          </template>

          <!-- List view -->
          <template v-if="viewType === 'List'">
            <ListView v-if="!(appointmentLoading || loading || completeLoadinChecker)"
              :listAppointments="listAppointments" :handleAppointmentSelect="handleAppointmentSelect"
              :handleBlockTimeSelect="handleBlockTimeSelect" />
          </template>
        </div>
      </div>
    </div>
  </div>

  <!-- Sidebar for mobiles to manage calendar views, staff selection, location selection -->
  <template v-if="sideBarView == 'calendar-filter'">
    <CalendarMobileFilter :viewType="viewType" :staffs="LocationStaffs" @calendarViewHandle="changeViewType"
      @update:side-bar="UpdateSideBarFun" :SelectedStaff="SelectedStaff"
      @updateSelectedStaff="SelectedStaff = $event" />
  </template>

  <!-- Sidebar to create new appointment -->
  <template v-if="sideBarView == 'new-appointment'">
    <NewAppointmentSidebar @update:sidebar-view="updateSideBarView"
      :selectedDate="appointmentProp.date ? appointmentProp.date.format('YYYY-MM-DD') : ''"
      :selectedTime="appointmentProp.time" :selectedStaff="appointmentProp.staff" :formatedDate="formatedDate"
      :updatedTimes="timeRows" />
  </template>

  <!-- Sidebar to edit appointment -->
  <template v-if="sideBarView == 'edit-appointment'">
    <EditAppointmentSidebar @update:sidebar-view="updateSideBarView($event)" :appointment="appointmentDetails"
      :updatedTimes="timeRows" />
  </template>

  <!-- Sidebar to create new block time -->
  <template v-if="sideBarView == 'new-block-time'">
    <NewBlockTimeSidebar @update:sidebar-view="updateSideBarView($event)" :selectedDate="appointmentProp.date"
      :blockTimeDetail="blockTimeDetail" />
  </template>

  <!-- Bottom navigation bar for mobile (Calendar, Quick Sale, Customers, and More) -->
  <BottomNavigation />
</template>

<script>
import DayView from "@/components/calendar/views/day.vue"
import NewAppointmentSidebar from '@/components/calendar/sidebar/new-appointment.vue'
import EditAppointmentSidebar from '@/components/calendar/sidebar/edit-appointment.vue';
import NewBlockTimeSidebar from '@/components/calendar/sidebar/new-block-time.vue'
import moment from "moment";
import { isMobileFun } from "@/utils/isMobile";
import ThreeDayView from '@/components/calendar/views/three-day.vue'
import WeekView from '@/components/calendar/views/week.vue'
import ListView from '@/components/calendar/views/list.vue'
import { useLocationStore } from '~/store/location';
import { useAuthStore } from "~/store/auth";
import { useToasterStore } from "@/store/toaster";
import { useCalendarDateStore } from "~/store/calendarDate";
import { FALSE, sassFalse } from "sass";

const { getStaffByLocationId } = useStaff();
const { getAppointmentList, getCalendarBlockTimes } = useCalendarApi();
const { getAppointmentDetails } = useAppointment();
const { getSettings } = useCalendarApi();

export default {
  data() {
    return {
      hidePlusBtn: ref(false),  // State to track dropdown visibility
      completeLoadinChecker: ref(false),  // Loading state when fetching staffs by locationId
      viewType: ref(),  // State to track the current view type
      SelectedStaff: ref(null),  // State to track current selected staff
      LocationStaffs: ref([]),  // State to store staffs by locationId
      DatesArr: ref([]),  // State to track formatted dates for three day view, week view, and list view
      appointments: ref([]),  // State to store appointments
      blockTime: ref([]),  // State to store block times (Where staff is not available)
      blockTimeDetail: ref(null),  // State to store block time details
      appointmentLoading: ref(false),  // Loading state when fetching appointments
      appointmentDetails: ref(null),  // State to store appointment details
      appointmentProp: ref({
        date: this.calendarDate ? this.calendarDate[0] : new Date(),
      }),  // State to store pre-selected appointment details (date, time, staff) to pass initial values to NewAppointmentSidebar and NewBlockTimeSidebar
      canScrollLeft: ref(false),  // State to track scrollability on left side of calendar
      canScrollRight: ref(false),  // State to track scrollability on right side of calendar
      targetElement: ref(null),  // State to track the target element (calendar-scroll-one-time) for scrolling
      userDetailShow: ref(true),  // State to track visibility of right scroll icons (which is used for scrolling) based on the user dropdown visibility in CalendarHeader
      timeRows: ref([]),  // State to maintain hourly time slots
      backgroundColor: ref(''),
      endTime: ref(''),  // State to control the calendar's visible time boundary by preventing the display of time slots beyond the business's configured closing hours
      loading: false,  // Loading state when fetching appointment details
      fetchingBlockTime: ref(false),  // Loading state when fetching block times
      fetchingStaffByLoc: ref(false),  // Loading state when fetching staffs by locationId
      mouseX: 0,
      mouseY: 0,
      rafId: null,
      mouseMoveThrottleTime: 16, // ~60fps
      lastMouseMoveTime: 0,
      currentHoveredTime: ref(""),
      sideBarView: null,  // Variable to track the current sidebar view (new-appointment, edit-appointment, new-block-time, or calendar-filter)
      timeZone: "Asia/Kolkata",  // Variable to store business's configured timezone for all time-based features
      rangeDate: {},  // Variable to hold start and end dates for List view to highlight the dates between start and end dates
      calendarDate: [],  // Variable to track start date, end date, and present date locally from calendarDate in store
      isMobile: isMobileFun(),  // Variable to track if the device is mobile or not
      route: useRoute(),  // Variable to access the current route
      locationStore: useLocationStore(),  // Access the location store
      authStore: useAuthStore(),  // Access auth store
      toasterStore: useToasterStore(),  // Access toaster store
      calendarDateStore: useCalendarDateStore(),  // Access calendarDate store
      rafId: null,
      followerRafId: null,
      lastItem: null,
      lastIncrementMinutes: null,
      mousePosition: { x: 0, y: 0 },
      mouseMoveTimeout: null,
      lastMouseEvent: null,
      isMouseMoving: false,
      currentTimeSlotPosition: {
        left: 0,
        top: 0,
        width: 0,
        height: 0
      }
    }
  },
  components: {
    DayView,
    ThreeDayView,
    WeekView,
    ListView,
    NewAppointmentSidebar,
    EditAppointmentSidebar,
    NewBlockTimeSidebar
  },
  methods: {
    // Toggle the visibility of the dropdown menu
    showDropdown() {
      this.hidePlusBtn = !this.hidePlusBtn;
    },

    createNewAppointment() {
      this.appointmentProp = {
        date: moment(this.calendarDate[0]),
      };
      this.sideBarView = 'new-appointment';
    },

    // Function to change calendar view
    changeViewType(type) {
      // If the view type is the same as the previous view type, return, else update the view
      if (this.viewType === type) return;
      this.completeLoadinChecker = true;
      this.viewType = type;
    },

    // Hide the right scroll icons when user dropdown menu is open (in CalendarHeader) and vice-versa
    getUserDetail(params) {
      this.userDetailShow = !params
    },

    // Fetch staff data according to location, handles staff selection logic for each view and triggers appointment and block time fetching
    async getStaffByLoc(id = 1) {
      if (this.fetchingStaffByLoc) return;
      this.fetchingStaffByLoc = true;  // Set loading state
      this.completeLoadinChecker = true;  // Set loading state

      // Fetch staff data based on location ID
      const { data } = await getStaffByLocationId({
        location_id: id,
        start_date: moment(this.calendarDate[1]).format("YYYY/MM/DD"),
        end_date: moment(this.calendarDate[2]).format("YYYY/MM/DD")
      });

      // Update the selected staff and location staffs based on the view type
      if (this.viewType == "Day" || this.viewType == "List") {
        // If current selected staff is not "All Staff" (0) and either no staff is selected or selected staff no longer exists in new data, select first available staff
        if (this.SelectedStaff != 0 && (!this.SelectedStaff || data.filter(st => st.id == this.SelectedStaff).length == 0)) {
          this.SelectedStaff = data[0].id
        }

        // Include "All Staffs" option at the beginning of staff list
        this.LocationStaffs = [{ id: 0, name: 'All Staffs' }, ...data];
      } else {
        if (data.length > 0) {
          // If no staff selected or selected staff not found in new data, select first staff
          if (!this.SelectedStaff || data.filter(st => st.id == this.SelectedStaff).length == 0) {
            this.SelectedStaff = data[0].id
          }
          // Set initial staff for new appointments
          this.appointmentProp.staff = data[0];
          this.LocationStaffs = data;  // Use staff list without "All Staffs" option
        } else {
          // If no staff available, fallback to Day view
          this.viewType = "Day"
        }
      }

      // Fetch appointments and block times based on the view type
      if (this.viewType === "List") {
        await this.fetchAppointments(moment(this.rangeDate.start).format("YYYY/MM/DD"), moment(this.rangeDate.end).format("YYYY/MM/DD"))
        await this.fetchBlockTimes(moment(this.rangeDate.start).format("YYYY/MM/DD"), moment(this.rangeDate.end).format("YYYY/MM/DD"))
      }
      else {
        await this.fetchAppointments();
        await this.fetchBlockTimes();
      }
      this.fetchingStaffByLoc = false;  // Set loading state
      this.completeLoadinChecker = false;  // Set loading state
    },

    // Handles navigation to previous dates based on current view type
    prevDate() {
      if (this.viewType == "Day") {
        // For Day view: move back by 1 day
        this.calendarDateStore.updateSelectedDate(moment(this.calendarDate[0]).subtract(1, "days").toDate());
        this.calendarDateStore.updateStartDate(moment(this.calendarDate[1]).subtract(1, "days").toDate());
        this.calendarDateStore.updateEndDate(moment(this.calendarDate[2]).subtract(1, "days").toDate());
      }
      else if (this.viewType == "ThreeDay") {
        // For Three Day view: move back by 3 days and generate new Three Dates array
        this.calendarDateStore.updateSelectedDate(moment(this.calendarDate[0]).subtract(3, "days").toDate());
        this.generateThreeDayArr();
      }
      else if (this.viewType == "Week") {
        // For Week view: move back by 7 days and generate new Week Dates array
        this.calendarDateStore.updateSelectedDate(moment(this.calendarDate[0]).subtract(7, "days").toDate());
        this.generateWeekArr();
      }
      else if (this.viewType == "List") {
        // For List view: move back by 1 month
        const newDateStart = this.rangeDate.start;
        const newDateEnd = this.rangeDate.end;
        newDateStart.setMonth(newDateStart.getMonth() - 1);
        newDateEnd.setMonth(newDateEnd.getMonth() - 1);
        this.calendarDateStore.updateListRangeStart(newDateStart);
        this.calendarDateStore.updateListRangeEnd(newDateEnd);
      }
      // Update appointment prop date with new selected date
      this.appointmentProp.date = moment(this.calendarDate[0]);
      this.getStaffByLoc(this.locationId);  // Fetch updated staff and appointment data for new date range
    },

    // Handles navigation to next dates based on current view type
    nxtDate() {
      if (this.viewType == "Day") {
        // For Day view: move forward by 1 day
        this.calendarDateStore.updateSelectedDate(moment(this.calendarDate[0]).add(1, "days").toDate());
        this.calendarDateStore.updateStartDate(moment(this.calendarDate[1]).add(1, "days").toDate());
        this.calendarDateStore.updateEndDate(moment(this.calendarDate[2]).add(1, "days").toDate());
      }
      else if (this.viewType == "ThreeDay") {
        // For Three Day view: move forward by 3 days and generate new Three Dates array
        this.calendarDateStore.updateSelectedDate(moment(this.calendarDate[0]).add(3, "days").toDate());
        this.generateThreeDayArr();
      }
      else if (this.viewType == "Week") {
        // For Week view: move forward by 7 days and generate new Week Dates array
        this.calendarDateStore.updateSelectedDate(moment(this.calendarDate[2]).add(1, "days").toDate());
        this.generateWeekArr();
      }
      else if (this.viewType == "List") {
        // For List view: move forward by 1 month
        const newDateStart = this.rangeDate.start;
        const newDateEnd = this.rangeDate.end;
        newDateStart.setMonth(newDateStart.getMonth() + 1);
        newDateEnd.setMonth(newDateEnd.getMonth() + 1);
        this.calendarDateStore.updateListRangeStart(newDateStart);
        this.calendarDateStore.updateListRangeEnd(newDateEnd);
      }
      // Update appointment prop date with new selected date
      this.appointmentProp.date = moment(this.calendarDate[0]);
      this.getStaffByLoc(this.locationId);  // Fetch updated staff and appointment data for new date range
    },

    // Handles date selection across different calendar views
    selectDate(date) {
      if (this.viewType == "Day") {
        // For Day view: Update all three dates (selected, start, end) to the clicked date
        this.calendarDateStore.updateSelectedDate(moment(date).toDate());
        this.calendarDateStore.updateStartDate(moment(date).toDate());
        this.calendarDateStore.updateEndDate(moment(date).toDate());
      }
      else if (this.viewType == "ThreeDay") {
        // For Three Day view: Update selected date and generate new Three Dates array
        this.calendarDateStore.updateSelectedDate(moment(date).toDate());
        this.generateThreeDayArr();
      }
      else if (this.viewType == "Week") {
        // For Week view: Update selected date and generate new Week Dates array
        this.calendarDateStore.updateSelectedDate(moment(date).toDate());
        this.generateWeekArr();
      }
      // Update appointment prop date with new selected date
      this.appointmentProp.date = moment(this.calendarDate[0]);
      this.getStaffByLoc(this.locationId);  // Fetch updated staff and appointment data for new date range
    },

    // Generates an array of 3 consecutive days starting from selected date for Three Day view
    generateThreeDayArr() {
      // Update store with correct start and end dates
      this.calendarDateStore.updateStartDate(this.calendarDate[0]);
      this.calendarDateStore.updateEndDate(moment(this.calendarDate[0]).add(2, "days").toDate());
      this.DatesArr = [
        moment(this.calendarDate[0]).format("ddd, DD MMM"),
        moment(this.calendarDate[0]).add(1, "days").format("ddd, DD MMM"),
        moment(this.calendarDate[0]).add(2, "days").format("ddd, DD MMM")
      ]
    },

    // Generates an array of 7 consecutive days starting from selected date for Week view
    generateWeekArr() {
      this.DatesArr = [];
      // Update store with correct start and end dates
      this.calendarDateStore.updateStartDate(moment(this.calendarDate[0]).startOf("isoWeek").toDate());
      this.calendarDateStore.updateEndDate(moment(this.calendarDate[0]).endOf("isoWeek").toDate());

      let currentDate = moment(this.calendarDate[1]);
      while (currentDate.toDate() <= this.calendarDate[2]) {
        this.DatesArr.push(moment(currentDate).format("ddd, DD MMM"));
        currentDate.add(1, "day");
      }
    },

    // Provides consistent date formatting for CalendarHeader and NewAppointmentSidebar based on view type
    formatedDate() {
      if (this.viewType == "Day") {
        // For Day view: Format as full day name, month, date and year
        return moment(this.calendarDate[0]).format("dddd MMMM DD,YYYY");
      } else if (this.viewType == "ThreeDay") {
        // For Three Day view: Format as date range
        return (
          moment(this.calendarDate[1]).format("DD-MM-YYYY") + " - " + moment(this.calendarDate[2]).format("DD-MM-YYYY")
        );
      } else if (this.viewType == "Week") {
        // For Week view: Format as date range
        return (
          moment(this.calendarDate[1]).format("DD-MM-YYYY") + " - " + moment(this.calendarDate[2]).format("DD-MM-YYYY")
        );
      } else if (this.viewType == "List") {
        // For List view: Format as month range
        return moment(this.rangeDate.start).format("DD") + " - " + moment(this.rangeDate.end).format("DD MMMM YYYY");
      }
    },

    // Fetch appointments list
    async fetchAppointments(fromDate, toDate) {
      if (this.appointmentLoading) return;  // If loading, return
      this.appointmentLoading = true;  // Set loading state
      // Fetch appointments list
      const res = await getAppointmentList({
        staff: "",
        from_date: fromDate || moment(this.calendarDate[1]).format("YYYY/MM/DD"),
        to_date: toDate || moment(this.calendarDate[2]).format("YYYY/MM/DD"),
        location_id: this.locationId ?? 1
      });
      this.appointmentLoading = false;  // Set loading state
      this.appointments = res.data;  // Update appointments list
    },

    // Fetch block times
    async fetchBlockTimes(fromDate, toDate) {
      if (this.fetchingBlockTime) return;  // If loading, return
      this.fetchingBlockTime = true;  // Set loading state
      const res = await getCalendarBlockTimes({
        start_date: fromDate || moment(this.calendarDate[1]).format("YYYY/MM/DD"),
        end_date: toDate || moment(this.calendarDate[2]).format("YYYY/MM/DD"),
        location_id: this.locationId ?? 1
      });
      this.blockTime = res.data ? res.data : null;
      this.fetchingBlockTime = false;  // Set loading state
    },

    // Fetch appointment details on appointment click
    handleAppointmentSelect(appointment) {
      this.fetchAppointmentDetails(appointment.appointment_id);
    },

    // Handles block time selection and editing
    handleBlockTimeSelect(id) {
      this.blockTimeDetail = {};  // Initialize empty block time detail object
      // Find the selected block time from blockTime array
      this.blockTime.forEach(e => {
        if (id == e.id) {
          this.blockTimeDetail = e;
        }
      });
      // Find and assign staff details to block time
      this.LocationStaffs.forEach(e => {
        if (e.id == this.blockTimeDetail.staff_id) {
          this.blockTimeDetail.staff = e;
        }
      });
      // Check permissions for own block time
      if (this.blockTimeDetail.staff_id == this.authStore.user.id && !isPermissionGrantHandler('create_own_time_block')) {
        this.toasterStore.error({ text: "Not enough permission" });
        return;
      }
      // Check permissions for other's block time
      if (this.blockTimeDetail.staff_id != this.authStore.user.id && !isPermissionGrantHandler('create_other_time_block')) {
        this.toasterStore.error({ text: "Not enough permission" });
        return;
      }
      this.sideBarView = 'new-block-time';  // Set sidebar view to new block time if permissions are granted
    },

    // Handles appointment detection and positioning in the calendar
    haveAppointment(staff_id, time) {
      // Convert time parameters to moment objects for comparison
      var search_start = moment(time, "hh:mm a");
      var search_end = moment(time, "hh:mm a").minutes(59);
      var FoundAppointments = [];
      var StaffAppointments = [];
      // Process appointments if they exist
      if (this.appointments.length > 0) {
        this.appointments?.map((el) => {
          if (el.appointment_services.length > 0) {
            if (this.viewType == "Day") {
              // Handle Day view
              el.appointment_services.map((el1) => {
                // Collect all appointments for staff
                if (el1.staff.id == staff_id?.id) {
                  StaffAppointments.push({
                    type: "appointment",
                    appointment_id: el.appointment_id,
                    start_time: el1.start_time,
                    end_time: el1.end_time,
                    staff: el1.staff,
                    service: el1.service,
                    staff_id: el1?.staff?.id
                  });
                }
                // Find appointments in current time slot
                // Find appointments in current time slot
                if (moment(el1.start_time, "HH:mm:ss").isBetween(search_start, search_end) || moment(el1.start_time, "HH:mm:ss").isSame(search_start)) {
                  if (el1.staff.id == staff_id?.id) {
                    FoundAppointments.push({
                      type: "appointment",
                      appointment_id: el.appointment_id,
                      start_time: el1.start_time,
                      end_time: el1.end_time,
                      staff: el1.staff,
                      service: el1.service,
                      staff_id: el1?.staff?.id
                    });
                  }
                }
              });
            } else {
              // Handle other views (ThreeDay, Week)
              // Process appointments for specific date and staff
              var date = moment(staff_id, "ddd, DD MMM").format("YYYY-MM-DD");
              if (el.date == date) {
                el.appointment_services.map((el1) => {
                  if (el1.staff.id == this.SelectedStaff) {
                    StaffAppointments.push({
                      type: "appointment",
                      appointment_id: el.appointment_id,
                      start_time: el1.start_time,
                      end_time: el1.end_time,
                      staff: el1.staff,
                      service: el1.service,
                      staff_id: el1?.staff?.id
                    });
                  }
                  if (moment(el1.start_time, "HH:mm:ss").isBetween(search_start, search_end) || moment(el1.start_time, "HH:mm:ss").isSame(search_start)) {
                    if (el1.staff.id == this.SelectedStaff) {
                      FoundAppointments.push({
                        type: "appointment",
                        appointment_id: el.appointment_id,
                        start_time: el1.start_time,
                        end_time: el1.end_time,
                        staff: el1.staff,
                        service: el1.service
                      });
                    }
                  }
                });
              }
            }
          }
        });
      }
      // Process block times similarly as appointments
      if (this.blockTime.length > 0) {
        this.blockTime?.map((el) => {
          if (this.viewType == "Day") {
            if (el.staff_id == staff_id.id) {
              StaffAppointments.push({
                type: "blockTime",
                id: el.id,
                start_time: el.start_time,
                end_time: el.end_time,
                staff_id: el.staff_id
              });
            }
            if (moment(el.start_time, "HH:mm:ss").isBetween(search_start, search_end) || moment(el.start_time, "HH:mm:ss").isSame(search_start)) {
              if (el.staff_id == staff_id.id) {
                FoundAppointments.push({
                  type: "blockTime",
                  appointment_id: el.id,
                  start_time: el.start_time,
                  end_time: el.end_time,
                  staff_id: el.staff_id,
                  description:
                    el.description.split(" ").slice(0, 2).join(" ") + " ..."
                });
              }
            }
          } else {
            var date = moment(staff_id, "ddd, DD MMM").format("YYYY-MM-DD");
            if (el.date == date) {
              if (el.staff_id == this.SelectedStaff) {
                StaffAppointments.push({
                  type: "blockTime",
                  id: el.id,
                  start_time: el.start_time,
                  end_time: el.end_time,
                  staff_id: el.staff_id
                });
              }
              if (moment(el.start_time, "HH:mm:ss").isBetween(search_start, search_end) || moment(el.start_time, "HH:mm:ss").isSame(search_start)) {
                if (el.staff_id == this.SelectedStaff) {
                  FoundAppointments.push({
                    type: "blockTime",
                    appointment_id: el.id,
                    start_time: el.start_time,
                    end_time: el.end_time,
                    staff_id: el.staff_id,
                    description:
                      el.description.split(" ").slice(0, 2).join(" ") + " ..."
                  });
                }
              }
            }
          }
        });
      }
      // Calculate positioning for found appointments
      if (FoundAppointments.length > 0) {
        FoundAppointments.map((el, index, array) => {
          // Calculate total appointments and positioning
          var totalAppointments = array.length;
          var leftIndex = 0;
          if (StaffAppointments.length) {
            // Process overlapping appointments
            var filteredList = StaffAppointments.filter((element) => element.appointment_id != el.appointment_id);

            filteredList = filteredList?.filter(
              (el2) =>
                moment(el2.start_time, "HH:mm:ss").hour() !=
                moment(el.start_time, "HH:mm:ss").hour()
            );

            if (filteredList.length > 0) {
              var sameTiming = [];
              filteredList?.map((element) => {
                if (
                  moment(el.start_time, "HH:mm:ss").isBetween(moment(element.start_time, "HH:mm:ss"), moment(element.end_time, "HH:mm:ss")) ||
                  moment(el.end_time, "HH:mm:ss").isBetween(moment(element.start_time, "HH:mm:ss"), moment(element.end_time, "HH:mm:ss")) ||
                  moment(el.end_time, "HH:mm:ss").isSame(moment(element.end_time, "HH:mm:ss")) ||
                  moment(element.start_time, "HH:mm:ss").isBetween(moment(el.start_time, "HH:mm:ss"), moment(el.end_time, "HH:mm:ss"))
                ) {
                  if (moment(el.start_time, "HH:mm:ss").isBetween(moment(element.start_time, "HH:mm:ss"), moment(element.end_time, "HH:mm:ss"))) {
                    leftIndex += 1;
                  }
                  sameTiming.push(element);
                }
              });
              totalAppointments += sameTiming.length;
            }
          }
          // Set visual properties for appointment display
          var minutes = moment(el.start_time, "hh:mm A").minutes();
          var duration = moment.duration(moment(el.end_time, "hh:mm A").diff(moment(el.start_time, "hh:mm A")));
          // Calculate positioning values
          el.marginTop = minutes * 1.67 + "%";
          el.left = ((index + leftIndex) / totalAppointments) * 100 + "%";
          el.height = duration.asMinutes() * 1.67 + "%";
          el.width = 100 / totalAppointments + "%";
          el.backgroundColor = this.backgroundColor ? (el.staff ? el.staff.color : '#E5FFC9') : (el.service ? el.service.color : '#E5FFC9');
          return el;
        });
        return FoundAppointments;
      } else {
        return null;
      }
    },

    // Handles staff availability and working hours
    haveBlockTime(staff_id, time) {
      // Convert time to moment object for comparison
      var search_start = moment(time, "hh:mm A");
      var search_end = moment(time, "hh:mm A").minutes(59);
      var foundBlockTimes = false;
      if (this.viewType == "Day") {
        // Handle Day view
        // Get day number (0-6) for the current date
        var day_no = moment(this.calendarDate[0]).day();
        var staff = this.LocationStaffs.find((el) => el.id == staff_id.id);  // Find staff by ID
        if (staff) {
          // Find working hours for current day
          var working_hours = staff?.working_hour?.find(
            (el) => el.day_no == day_no
          );
          if (working_hours) {
            // Calculate working hours boundaries
            var start = moment(working_hours.start_time, "hh:mm A").subtract('10', 'minutes');
            var end = moment(working_hours.end_time, "hh:mm A");
            // Check if time is outside working hours or day is marked as closed
            if (!search_start.isBetween(start, end) || working_hours?.open === 0) {
              foundBlockTimes = true;
            }
          }
        }
      } else {
        // Handle other views
        // Get day number from formatted date string
        var day_no = moment(staff_id, "ddd, DD MMM").day();
        // Find staff by selected staff ID
        var staff = this.LocationStaffs.find(
          (el) => el.id == this.SelectedStaff
        );
        // Similar working hours check as Day view
        if (staff) {
          var working_hours = staff?.working_hour?.find(
            (el) => el.day_no == day_no
          );
          if (working_hours) {
            var start = moment(working_hours.start_time, "hh:mm A").subtract('10', 'minutes');
            var end = moment(working_hours.end_time, "hh:mm A");
            if (!search_start.isBetween(start, end) || working_hours?.open === 0) {
              foundBlockTimes = true;
            }
          }
        }
      }
      return foundBlockTimes;
    },

    // Structures appointments for list view
    listAppointments() {
      if (this.viewType == "List") {
        const appointmentDate = {};
        // Create initial date keys from appointments
        this.appointments?.map((item) => {
          const date = item.date;
          appointmentDate[date] = {
            isBackgroundStaff: this.backgroundColor,
            appt: [],
            blockTime: []
          };
        });

        // Add dates from block times
        this.blockTime?.map((item) => {
          const date = item.date;
          if (!(date in appointmentDate)) {
            appointmentDate[date] = {
              appt: [],
              blockTime: []
            };
          }
        });

        // Process appointments
        if (this.appointments.length > 0) {
          this.appointments?.map((item) => {
            const date = item.date;
            if (!appointmentDate[date].appt) {
              appointmentDate[date].appt = [];
            }
            // Handle selected staff filtering
            if (this.SelectedStaff != 0) {
              var obj = { ...item };
              obj.appointment_services = item?.appointment_services?.filter(
                (el) => el.staff_id == this.SelectedStaff
              );
              item.appointment_services.forEach(e => {
                if (e.staff_id === this.SelectedStaff && obj.appointment_services.length > 0) {
                  appointmentDate[date].appt.push(item);
                }
              });
            } else {
              if (item.appointment_services.length > 0) {
                appointmentDate[date].appt.push(item);
              }
            }
          });
        }

        // Process block times
        if (this.blockTime.length > 0) {
          this.blockTime.map((item) => {
            const date = item.date;
            if (!appointmentDate[date].blockTime) {
              appointmentDate[date].blockTime = [];
            }
            // Filter by selected staff
            if (this.SelectedStaff != 0) {
              if (item.staff_id == this.SelectedStaff) {
                appointmentDate[date].blockTime.push(item);
              }
            } else {
              appointmentDate[date].blockTime.push(item);
            }
          });
        }
        // Create final filtered appointments object
        let finalAppt = [];
        Object.keys(appointmentDate).forEach(key => {
          if ((appointmentDate[key].appt.length > 0 && appointmentDate[key].appt[0].appointment_services.length > 0) || appointmentDate[key].blockTime.length > 0) {
            finalAppt[key] = appointmentDate[key];
          }
        });
        return finalAppt;
      }
    },

    // Sets core calendar configurations
    async getCalendarSettings() {
      // Fetch calendar settings
      var res = await getSettings();
      this.isMobile = this.viewType = res.data.default_view;  // Default view type based on device
      // this.isMobile = this.viewType = "ThreeDay";  // Default view type based on device
      var timeFormat = res.data.time_format == "12 Hours" ? "hh:mm A" : "HH:mm";  // Configure time format
      this.timeZone = res.data.time_zone;  // Set timezone
      var timeArray = [];  // Initialize array for time slots
      var startTime = moment(res.data.visible_hour_start_time, "hh:mm A");
      var endTime = moment(res.data.visible_hour_end_time, "hh:mm A");
      var index = 1;

      // Handle partial hour start times
      if (startTime.format("mm") > 0) {
        timeArray.push({ id: index, time: startTime.format(timeFormat) });
        startTime.add((60 - startTime.format("mm")), "minutes");
      }
      // Generate hourly time slots
      while (startTime.isBefore(endTime)) {
        timeArray.push({ id: index, time: startTime.format(timeFormat) });
        startTime.add(1, "hour");
        index++;
      }
      // Set calendar configuration values
      // this.endTime = endTime;
      this.endTime = endTime.toDate();
      this.timeRows = timeArray;
      this.backgroundColor = res.data.calender_booking_card_color === 'Staff';
      this.changeViewType(this.viewType);  // Update view type
    },

    // Fetches appointment details
    async fetchAppointmentDetails(appointment_id) {
      this.loading = true;  // Set loading state
      // Fetch appointment details
      const res = await getAppointmentDetails({
        appointment_id: appointment_id
      });
      this.appointmentDetails = res.data;  // Store fetched appointment details
      this.loading = false;  // Set loading state
      let isOwnAppt = false;
      // Check if appointment belongs to current user
      this.appointmentDetails.appointment_services.forEach(s => {
        if (s.staff_id == this.authStore.user.id) {
          isOwnAppt = true;
        }
      });

      // Permission check for own appointments
      if (isOwnAppt && !isPermissionGrantHandler('edit_own_appointment')) {
        this.toasterStore.error({ text: "Not enough permission" });
        return;
      }

      // Permission check for other's appointments
      if (!isOwnAppt && !isPermissionGrantHandler('edit_other_appointment')) {
        this.toasterStore.error({ text: "Not enough permission" });
        return;
      }
      this.sideBarView = 'edit-appointment';  // Set sidebar view
    },

    // Creates new appointment.
    createNewAppt(data) {
      if (this.viewType == "Day") {  // Handle Day view appointment creation
        this.appointmentProp = {
          date: moment(this.calendarDate[0]),
          staff: data.staff,
          time: data.time
        }
      } else if (this.viewType == "ThreeDay") {  // Handle Three Day view appointment creation
        let staff = {};
        this.LocationStaffs.forEach(e => {
          if (e.id == this.SelectedStaff) {
            staff = e;
          }
        });
        this.appointmentProp = {
          date: data.staff + ' ' + moment(this.calendarDate[0]).format('YYYY'),
          staff: staff,
          time: data.time
        }
      } else if (this.viewType == "Week") {  // Handle Week view appointment creation
        let staff = {};
        this.LocationStaffs.forEach(e => {
          if (e.id == this.SelectedStaff) {
            staff = e;
          }
        });
        this.appointmentProp = {
          date: data.staff + ' ' + moment(this.calendarDate[0]).format('YYYY'),
          staff: staff,
          time: data.time
        }
      } else if (this.viewType == "List") {  // Handle List view appointment creation
        this.appointmentProp = {
          date: moment(this.calendarDate[1]),
          staff: data.staff,
          time: data.time
        }
      }
      // Check permissions for creating own appointments
      if (this.appointmentProp.staff.id == this.authStore.user.id && !isPermissionGrantHandler('create_own_appointment')) {
        this.toasterStore.error({ text: "Not enough permission" });
        return;
      }
      // Check permissions for creating appointments for others
      if (this.appointmentProp.staff.id != this.authStore.user.id && !isPermissionGrantHandler('create_other_appointment')) {
        this.toasterStore.error({ text: "Not enough permission" });
        return;
      }
      this.sideBarView = 'new-appointment';  // Set sidebar view
    },

    // Handles sidebar state transitions and post-action behaviors
    updateSideBarView(event) {
      this.sideBarView = null;  // Reset sidebar view state
      if (event == '1') {  // Handle refresh calendar view
        this.selectDate(moment(this.calendarDate[0]));
      } else if (event == '2') {  // Handle new appointment creation
        // Reset appointment properties
        this.appointmentProp = {
          date: this.calendarDate[0],
          staff: null
        };
        // Check permissions and open new appointment sidebar
        if (isPermissionGrantHandler('create_own_appointment') || isPermissionGrantHandler('create_other_appointment')) {
          this.sideBarView = 'new-appointment';
        }
      }
    },

    // Updates sidebar view state
    UpdateSideBarFun(e) {
      this.sideBarView = e
    },

    // Handles horizontal left scrolling of the calendar view
    scroll_left() {
      let content = document.querySelector(".calendar-scroll-one-time");  // Get calendar container element
      content.scrollLeft -= 100;  // Scroll left by 100px

      // Update scroll button visibility states
      if (content.scrollLeft == 0) {
        this.canScrollLeft = false;
      } else {
        this.canScrollLeft = true;
      }
      if (content.scrollLeft + content.clientWidth < content.scrollWidth) {
        this.canScrollRight = true;
      } else {
        this.canScrollRight = false;
      }
    },

    // Handles horizontal right scrolling of the calendar view
    scroll_right() {
      let content = document.querySelector(".calendar-scroll-one-time");  // Get calendar container element
      content.scrollLeft += 100;  // Scroll right by 100px

      // Update scroll button visibility states
      if (content.scrollLeft == 0) {
        this.canScrollLeft =false;
      } else {
        this.canScrollLeft = true;
      }
      if (content.scrollLeft + content.clientWidth < content.scrollWidth) {
        this.canScrollRight = true;
      } else {
        this.canScrollRight = false;
      }
    },
  },
  async mounted() {
    // Initialize date ranges from store
    this.rangeDate = this.calendarDateStore.rangeDate;
    this.calendarDate = this.calendarDateStore.calendarDate;
    this.getCalendarSettings();  // Fetch and set calendar settings
    const myStore = useLocationStore();  // Get location store
    const locationId = ref(myStore.locationId);  // Get location id
    await this.getStaffByLoc(locationId.value);  // Fetch staff and appointments for initial location
    // Handle appointment editing from URL query
    if (this.route.query.appt && this.route.query.appt != '') {
      this.fetchAppointmentDetails(this.route.query.appt);
    }
  },
  watch: {
    viewType(n, o) {
      this.SelectedStaff = 0;  // Resets staff selection
      this.completeLoadinChecker = true;
      this.appointments = [];
      this.blockTime = [];
      

      // Handles different view type transitions
      if (n == "ThreeDay") {
        // Filters staff list and generates three day array
        this.LocationStaffs = this.LocationStaffs.filter((el) => el.id != 0);
        this.generateThreeDayArr();
        // Sets default staff selection
        if (this.LocationStaffs.length > 0) {
          if (!this.SelectedStaff) {
            this.SelectedStaff = this.LocationStaffs[0].id;
          }
        }
        this.selectDate(moment(this.calendarDate[0]));
      } else if (n == "Week") {
        // Filters staff list and generates week array
        this.LocationStaffs = this.LocationStaffs.filter((el) => el.id != 0);
        this.generateWeekArr();
        // Sets default staff selection
        if (this.LocationStaffs.length > 0) {
          if (!this.SelectedStaff) {
            this.SelectedStaff = this.LocationStaffs[0].id;
          }
        }
        this.selectDate(moment(this.calendarDate[0]));
      } else if (n == "Day") {
        this.LocationStaffs = this.LocationStaffs.filter((el) => el.id != 0);
        this.LocationStaffs = [
          { id: 0, name: "All Staffs" },
          ...this.LocationStaffs
        ];
        this.calendarDateStore.updateStartDate(this.calendarDate[0]);
        if (!this.SelectedStaff) {
          this.SelectedStaff = 0;
        }
        this.selectDate(moment(this.calendarDate[0]));
      } else if (n == "List") {
        this.LocationStaffs = [
          { id: 0, name: "All Staffs" },
          ...this.LocationStaffs
        ];
        if (!this.SelectedStaff) {
          this.SelectedStaff = 0;
        }
        this.selectDate(moment(this.calendarDate[0]).startOf("month"));
      }
    },

    locationId(n, o) {
      // Fetches new staff and appointments when location changes
      this.getStaffByLoc(n);
    },

    targetElement(n, o) {
      // Updates scroll button visibility based on content width
      let content = document.querySelector(".calendar-scroll-one-time");

      // Updates canScrollRight and canScrollLeft states
      if (content.scrollLeft + content.clientWidth < content.scrollWidth) {
        this.canScrollRight = true;
      } else {
        this.canScrollRight = false;
      }
      if (content.scrollLeft == 0) {
        this.canScrollLeft = false;
      } else {
        this.canScrollLeft = true;
      }
    },

    LocationStaffs(n, o) {
      // Handles scroll button visibility after staff list updates
      setTimeout(() => {
        let content = document.querySelector(".calendar-scroll-one-time");
        // Updates scroll states after DOM update
        if (content) {
          if (content.scrollLeft + content.clientWidth < content.scrollWidth) {
            this.canScrollRight = true;
          } else {
            this.canScrollRight = false;
          }
          if (content.scrollLeft == 0) {
            this.canScrollLeft = false;
          } else {
            this.canScrollLeft = true;
          }
        }
      }, 1000);
    }
  },
  setup(props, context) {
    useHead({ title: "Calendars" });  // Set page title
    const myStore = useLocationStore();  // Initialize location store
    const locationId = ref(myStore.locationId);  // Create reactive reference to location ID

    // Watch for location store changes
    const stopWatching = watchEffect(() => {
      locationId.value = myStore.locationId;
    });
    onUnmounted(stopWatching);  // Cleanup watcher when component unmounts

    return {
      locationId,
    };
  },
}
</script>

<style scoped src="../assets/css/calendar.css" />
<style scoped src="./new-appointment.css" />
<style>
.vc-container {
  position: absolute;
  z-index: 1111;
  width: 35rem !important;
  right: 23rem;
}

.vc-highlight-content-solid {
  background-color: #071c4d;
}

.loader-container {
  height: 100vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon-container__ {
  width: 3rem;
  height: 3rem;
  background: #071c4d;
  border-radius: 5rem;
  display: flex!important;
  align-items: center;
  justify-content: center;
  position: absolute;
  z-index: 9999;
  left: 1rem;
  top: 1.2rem;
  cursor: pointer
  
  
  
  
}

.right__ {
  left: 90vw
  
}


</style>