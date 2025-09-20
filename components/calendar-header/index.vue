<template>
  <div class="header-container" :style="customStyle">
    <div class="calendar-header">
      <div class="calendar-header-col d-flex col-g5 none">
        <!-- View Type Selector (Day, 3 Days, Week, and List Views) -->
        <div v-if="isCalendar" class="calendar-switch-container none">
          <div @click="changeViewType('Day')" v-ripple class="calendar-switch-box"
            :class="viewType === 'Day' && 'calendar-switch-box-active'">
            <span>DAY</span>
          </div>
          <div @click="changeViewType('ThreeDay')" v-ripple class="calendar-switch-box"
            :class="viewType === 'ThreeDay' && 'calendar-switch-box-active'">
            <span>3 DAYS</span>
          </div>
          <div @click="changeViewType('Week')" v-ripple class="calendar-switch-box"
            :class="viewType === 'Week' && 'calendar-switch-box-active'">
            <span>WEEK</span>
          </div>
          <div @click="changeViewType('List')" :class="viewType === 'List' && 'calendar-switch-box-active'" v-ripple
            class="calendar-switch-box">
            <span>LIST</span>
          </div>
        </div>

        <!-- Staff Selector -->
        <div class="calendar-header-col select-staff none">
          <template v-if="isCalendar">
            <v-select v-model="selectedStaffVar" @update:modelValue="onChange" density="compact"
              class="select-input select-staff" label="Select Staff" color="#002478" variant="outlined"
              :items="truncateWithThreeDotsArr(LocationStaffs)" item-title="name" item-value="id" />
          </template>
        </div>

        <!-- Location Selector -->
        <div class="calendar-header-col none">
          <template v-if="isCalendar">
            <reusable-location-modal @getSelectedLoctionEmit="handleLocationEmit" textStyle="font-size:5rem" />
          </template>
        </div>
      </div>
      <div class="d-flex col-g5 mobile-flex-">
        <!-- Date Selector -->
        <div class="date-selector">
          <div v-if="isCalendar" class="date-picker-container">
            <!-- Previous Date Button -->
            <div @click="prevDate()" class="icon">
              <v-icon icon="mdi-chevron-left" size="25" color="#002478" />
            </div>

            <!-- Reset to Today Button -->
            <div class="date-container today">
              <p @click="handleDateClick({ date: new Date() })">TODAY</p>
              <div class="calendar-click-away" v-if="showCalendar" @click="handleClickAway" />
            </div>

            <!-- Date Picker/Calendar for List View -->
            <template v-if="showCalendar && viewType === 'List'">
              <VDatePicker v-model.range="rangeDate" mode="date"
                style="position: absolute; z-index: 1111; width: 35rem; right: -.2rem; left:0; top:4rem"
                :style="isMobile && 'left:1.5rem;right:0;max-width:4rem'" :expanded="isMobile" :is-dark="false"
                :attributes="[
                  {
                    key: 'today',
                    highlight: {
                      color: 'rgb(0, 36, 120)',
                      fillMode: 'outline',
                      contentClass: 'italic',
                    },
                    dates: new Date(),
                  }
                ]" />
            </template>

            <!-- Date Picker/Calendar for Day, 3 Days, and Week Views -->
            <VCalendar v-if="showCalendar && viewType !== 'List'" @dayclick="handleDateClick" v-model="selectedDate[1]"
              mode="date" style="position: absolute; z-index: 1111; width: 35rem; right: -.2rem; left:0; top:4rem"
              :style="isMobile && 'left:1.5rem;right:0;max-width:4rem'" :expanded="isMobile" :is-dark="false"
              :attributes='attributes' />

            <!-- Display Selected formatted date based on the view type -->
            <div @click="handleDatePicker" class="date-container picker">
              <p v-if="viewType === 'Day'">
                {{ formatedDate ? formatedDate() : '' }}
              </p>
              <p v-else-if="viewType === 'ThreeDay'">
                {{ formatedDate ? formatDates(formatedDate(), viewType) : '' }}
              </p>
              <p v-else-if="viewType === 'Week'">
                {{ formatedDate ? formatDates(formatedDate(), viewType) : '' }}
              </p>
              <p v-else-if="viewType === 'List'">
                {{ formatedDate ? formatedDate() : '' }}
              </p>
            </div>

            <!-- Next Date Button -->
            <div @click="nxtDate()" class="icon">
              <v-icon icon="mdi-chevron-right" size="25" color="#002478" />
            </div>
          </div>

          <!-- Filter button for mobile view to open calendar-filter sidebar to manage calendar views, staff selection, location selection, and user settings -->
          <img @click="handleFilter()" v-if="isMobile" src="../../assets//images/calendar-header/filter.svg" width="25"
            height="25">
        </div>

        <div class="notification d-flex  align-center position-relative">
          <!-- Notification Bell Icon with unreadCount count to toggle notification sidebar visibility -->
          <div class="notify-count-box cursor-pointer"
            @click="calendarStore.showNotification = !calendarStore.showNotification">
            <v-icon size="30" color="#566A7F">mdi-bell-outline</v-icon>
            <div class="counting-box" v-if="unreadCount > 0">{{ unreadCount }}</div>
          </div>

          <!-- User Profile Icon (image/first letter of name) to toggle user detail sidebar visibility -->
          <div class="admin position-relative none" @click="handleUserDetail">
            <div class="admin-name cursor-pointer">
              <span v-if="authStore?.user?.staff?.image && authStore?.user?.staff?.image">
                <img :src="authStore?.user?.staff?.image" alt="" width="25" />
              </span>
              <div v-else>
                {{ authStore?.user?.name?.[0]?.toUpperCase() }}
              </div>
            </div>
            <div class="admin-status" />
          </div>

          <!-- User Navigation Dropdown -->
          <div class="admin-dropdown" v-if="show">
            <div class="caret">
              <img src="~/assets/images/caret.png" alt="" />
            </div>
            <div class="admin-detail d-flex align-center col-g1">
              <div class="position-relative">
                <div class="admin-name cursor-pointer">
                  <span v-if="authStore?.user?.staff?.image && authStore?.user?.staff?.image">
                    <img :src="authStore?.user?.staff?.image" alt="" width="25" />
                  </span>
                  <div v-else>
                    {{ authStore?.user?.name?.[0].toUpperCase() }}
                  </div>
                </div>
                <div class="admin-status" />
              </div>
              <div>
                <h2 class="blue-font capitalize-first">{{ authStore.user.name }}</h2>
                <p>{{ authStore?.user?.role?.name }}</p>
              </div>
            </div>
            <ul class="user-setting">
              <li>
                <NuxtLink to="/my-account">
                  <img src="~/assets/images/user.png" alt="" width="24" />
                  <span>User Profile</span>
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/my-account">
                  <img src="~/assets/images/key.png" alt="" width="24" />
                  <span>Change Password</span>
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/setting">
                  <img src="~/assets/images/setting-icon.png" alt="" width="24" />
                  <span>Settings</span>
                </NuxtLink>
              </li>
              <li @click="logout">
                <img src="~/assets/images/log-out.png" alt="" width="24" />
                <span class="red-font">Log out</span>
              </li>
            </ul>
          </div>
          <!-- Overlay to close user navigation dropdown -->
          <div @click="handleClickAway" class="calendar-click-away" v-if="show" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useNotificationStore } from '../../store/notification.js';
const notificationStore = useNotificationStore();
const unreadCount = computed(() => notificationStore.unreadCount);

// Fetch notifications before rendering the component
onBeforeMount(async () => {
  await notificationStore.fetchNotifications();
});

// Format date for three-day view
function formatThreeDayView(startDate) {
  const endDate = moment(startDate).add(2, 'days');  // Calculate end date (2 days after start)
  const sameMonth = moment(startDate).isSame(endDate, 'month');  // Check if dates are in same month

  if (sameMonth) {
    return `${moment(startDate).format('DD')}-${moment(endDate).format('DD MMM, YYYY')}`;
  } else {
    return `${moment(startDate).format('DD MMM')} - ${moment(endDate).format('DD MMM, YYYY')}`;
  }
}

// Format date for week view
function formatWeekView(startDate) {
  const endDate = moment(startDate).add(6, 'days');  // Calculate end date (6 days after start)
  const sameMonth = moment(startDate).isSame(endDate, 'month');  // Check if dates are in same month

  if (sameMonth) {
    return `${moment(startDate).format('DD')}-${moment(endDate).format('DD MMM, YYYY')}`;
  } else {
    return `${moment(startDate).format('DD MMM')} - ${moment(endDate).format('DD MMM, YYYY')}`;
  }
}

// Format date for 
function formatDates(dateRange, type) {
  const dates = dateRange.split(' - ');  // Split date range string
  if (dates.length === 2) {
    const startDate = moment(dates[0], 'DD-MM-YYYY').format('DD MMM YYYY');  // Format start date
    // Call appropriate formatter based on view type
    if (type === "ThreeDay") return formatThreeDayView(startDate);
    else if (type === "Week") return formatWeekView(startDate);
  }
  return '';
}
</script>

<script>
import moment from 'moment';
import { useCalendar } from '~/store/calendar';
import { useLocationStore } from '~/store/location';
import { useAuthStore } from "~/store/auth";
import { truncateWithThreeDotsArr } from '../../utils/TruncateThreeDots';
import { useCalendarDateStore } from "~/store/calendarDate.js";

export default {
  props: {
    viewType: { type: String },
    changeViewType: Function,
    selectedStaff: Number,
    LocationStaffs: Array,
    updateSelectedDate: Function,
    prevDate: Function,
    nxtDate: Function,
    formatedDate: Function,
    fetchAppointments: Function,
    customStyle: { type: String },
    moduleTitle: { type: Boolean },
    isCalendar: { type: Boolean }
  },
  data() {
    return {
      today: new Date(),  // Current date
      attributes: [],  // Calendar attributes
      selectedDate: [],  // Selected date
      rangeDate: {},  // Date range for List view Date Picker
      showCalendar: false,  // Track calendar/Date Picker visibility
      show: false,  // Track visibility of user navigation dropdown overlay
      selectedStaffVar: ref(null),  // Track current selected staff
      isMobile: isMobileFun(),  // Track if the device is mobile or not
      locationStore: useLocationStore(),  // Location store
      calendarStore: useCalendar(),  // Calendar store
      calendarDateStore: useCalendarDateStore(),  // Calendar Date store
      authStore: useAuthStore(),  // Authentication store
    };
  },
  watch: {
    // Watch for changes in selectedStaff and update selectedStaffVar
    selectedStaff: {
      handler: function (n, o) {
        this.selectedStaffVar = this.selectedStaff;
      }
    },
    // Watch for changes in rangeDate and update calendarDateStore
    rangeDate: {
      handler(newVal, oldVal) {
        if (this.viewType !== 'List') return;  // Exit if view type is not List
        // Check if either `start` or `end` has changed
        if (newVal.start !== oldVal.start || newVal.end !== oldVal.end) {
          this.calendarDateStore.updateListRangeStart(newVal.start);
          if (this.viewType === "List") {
            this.calendarDateStore.updateSelectedDate(newVal.start);
          }
          this.calendarDateStore.updateListRangeEnd(newVal.end);
          this?.fetchAppointments(moment(newVal.start).format("YYYY/MM/DD"), moment(newVal.end).format("YYYY/MM/DD"));
          this.showCalendar = false;
        }
      },
      deep: true
    },
  },
  methods: {
    // Function to handle staff selection
    onChange(data) {
      this.selectedStaffVar = data
      this.$emit('update:selected-staff', data)
    },
    // Function to handle date selection (for day, three days, and week view + Today button)
    handleDateClick({ date }) {
      if (date) {
        if (this.viewType === "List") {
          const cDate = new Date();
          this.calendarDateStore.updateListRangeStart(new Date(cDate.getFullYear(), cDate.getMonth(), 1));
          this.calendarDateStore.updateListRangeEnd(new Date(date));
        }
        this.selectedDate[0] = new Date(date);
      }
      this.updateSelectedDate(date);
      this.showCalendar = false;
    },
    // Function to handle location selection
    handleLocationEmit(params) {
      this.locationStore.locationId = params;
    },
    // Function to emit side-bar event to open calendar filter
    handleFilter() {
      this.$emit('update:side-bar', 'calendar-filter')
    },
    // Function to handle date picker/calendar visibility
    handleDatePicker() {
      this.showCalendar = !this.showCalendar
    },
    // Logout function
    logout() {
      const router = useRouter();
      this.authStore.logout().then((_response) => router.push("/login")).catch((error) => console.log("API error", error));
    },
    // Function to handle overlay click to hide Calendar/Date Picker and user navigation dropdown
    handleClickAway() {
      this.showCalendar = false;
      this.show = false;
      this.$emit("is-user-visible", this.show);
    },
    // Handle visibility of user navigation dropdown
    handleUserDetail() {
      this.show = !this.show;
      this.$emit("is-user-visible", this.show);
    }
  },
  mounted() {
    // Initialize attributes and date ranges from store
    this.attributes = this.calendarDateStore.attributes;
    this.rangeDate = this.calendarDateStore.rangeDate;
    this.selectedDate = this.calendarDateStore.calendarDate;
  }
};
</script>

<style scoped src="./header.css" />
<style scoped>
.notify-count-box {
  position: relative;
}
.counting-box {
  position: absolute;
  top: -0.1rem;
  right: -0.1rem;
  height: 1.5rem;
  width: 1.5rem;
  border-radius: 50%;
  background-color: #002478;
  color: white;
  display: grid;
  place-items: center;
  font-size: .7rem;
  font-weight: 600;
}
.calendar-click-away {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.1);
  z-index: 10;
}
.title-text-container h5 {
  color: #002478;
  font-size: 1.6rem;
}
.module-title-class {
  flex: .2;
  text-align: left;
  display: flex;
  justify-content: flex-start;
}
@media (max-width:950px) {
  .none {
    display: none;
  }
}
</style>