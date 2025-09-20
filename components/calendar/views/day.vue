<template>
  <div v-for="item in timeRows" class="calendar-time-row-container">
    <div class="time-card">
      <p class="time-text">{{ item?.time }}</p>
    </div>
    <template v-if="showCurrentTimeBar(item?.time)">
      <div class="calendar_line_container" :style="{ 'margin-top': currentTimeMargin + 'px' }">
        <div class="current_time_cl">
          <span>{{ currentTime }}</span>
        </div>
        <div class="calendar-line" />
      </div>
    </template>
    <template v-for="childItem in LocationStaffs">
      <template v-if="selectedStaff == 0 || selectedStaff == childItem.id">
        <template v-if="childItem.id != 0">
          <CalendarTimeCard 
            :childItem="childItem" 
            :item="item"
            :appointments="appointments"
            :blockTime="blockTime"
            :haveAppointment="haveAppointment"
            :handleAppointmentSelect="handleAppointmentSelect" 
            :handleBlockTimeSelect="handleBlockTimeSelect"
            :createNewAppt="createNewAppt" 
            :haveBlockTime="haveBlockTime" 
            :endTime="endTime" />
        </template>
      </template>
    </template>
  </div>
</template>

<script>
import moment from 'moment-timezone';

export default {
  emits: ['time-hover'],
  data() {
    return {
      timeRows: [],  // Time Rows (CalendarTimeCard)
      currentTimeMargin: 0,  // Track top margin for current time bar
      currentTime: null,  // Current time
      visibleTimeRows: [], // Add this new property
      observer: null,
      hoverDebounceTimeout: null,
      lastHoverTime: null
    };
  },
  props: {
    selectedStaff: Number,
    timeZone: String,
    endTime: Object,
    updatedTimeRows: Array,
    LocationStaffs: Array,
    haveAppointment: Function,
    handleAppointmentSelect: Function,
    handleBlockTimeSelect: Function,
    createNewAppt: Function,
    haveBlockTime: Function,
    appointments: {
      type: Array,
      default: () => []
    },
    blockTime: {
      type: Array,
      default: () => []
    }
  },
  methods: {
    // Returns true if the current time is between the given time and time + 59 minutes to display the current time bar
    showCurrentTimeBar(time) {
      var search_start = moment(time, "hh:mm a");  // Start time
      var search_end = search_start.clone().add(59, "minutes");  // End time
      var c_time = moment(this.currentTime, "hh:mm a");  // Current time
      this.currentTimeMargin = c_time.minutes();
      return moment(c_time, "hh:mm a").isBetween(search_start, search_end);  // Check if current time is between start and end time
    },
    // Updates the current time
    updateCurrentTime() {
      const updateTime = () => {
        const newTime = moment().tz(this.timeZone).format("hh:mm a");
        this.currentTimeMargin = moment(newTime, "hh:mm a").minutes();
        this.currentTime = newTime;
      };

      updateTime();  // Initially, update the time
      const intervalId = setInterval(updateTime, 1000);  // Set up an interval to update the time periodically (every second)

      return intervalId;  // Return the interval ID so you can clear it when necessary
    },
    // Add this new method
    initializeIntersectionObserver() {
      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              const index = parseInt(entry.target.dataset.index);
              this.loadTimeRowsAround(index);
            }
          });
        },
        {
          root: null,
          rootMargin: '100px 0px',
          threshold: 0.1
        }
      );
    },
    // Add this new method
    loadTimeRowsAround(index) {
      const buffer = 5; // Load 5 rows above and below
      const start = Math.max(0, index - buffer);
      const end = Math.min(this.timeRows.length, index + buffer);

      for (let i = start; i < end; i++) {
        if (!this.visibleTimeRows.includes(i)) {
          this.visibleTimeRows.push(i);
        }
      }
    },
  },
  mounted() {
    // Update time rows on component mount.
    this.timeRows = this.updatedTimeRows;
    this.initializeIntersectionObserver();
    this.visibleTimeRows = [0, 1, 2, 3, 4]; // Initially show first 5 rows
    
    // Add this line to start updating current time
    this.updateCurrentTime();
  },
  beforeDestroy() {
    if (this.observer) {
      this.observer.disconnect();
    }
  }
};
</script>

<style scoped src="../../../assets/css/calendar.css" />