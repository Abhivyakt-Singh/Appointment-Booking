<script>
import AppointmentCard from '@/components/calendar/calendar-appointment-card.vue'
import BlockTimeCard from '@/components/calendar/calendar-bloctime-card.vue'
import BreakTimeCard from '@/components/calendar/calendar-break-time-card.vue'
import { useCalendar } from "@/store/calendar"
import moment from "moment";

export default {
  components: { AppointmentCard, BreakTimeCard, BlockTimeCard },
  props: {
    childItem: { required: false },
    item: { required: false },
    endTime: Object,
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
  data() {
    return {
      timeRowsArr: [],
      calendarStore: useCalendar(),
      appointmentsKey: 0, // Add this to force re-render
      localAppointments: [], // Add this line
      timeCache: new Map(), // Limited size cache for calculated times
      MAX_CACHE_SIZE: 20, // Limit cache size
    }
  },
  computed: {
    // Pre-compute appointments and block times
    computedAppointments() {
      // Return local appointments instead of prop
      return this.localAppointments;
    }
  },
  methods: {
    showNumber(event, increment) {
      if (!event.target.matches(':hover')) return;

      // Check cache first
      const cacheKey = `${this.item.time}-${increment}`;
      if (this.timeCache.has(cacheKey)) {
        event.target.setAttribute('data-value', this.timeCache.get(cacheKey));
        return;
      }

      // Calculate new time if not in cache
      let getTime = this?.item?.time?.split(' ');
      const value = getTime?.[0];
      const [hours, minutes] = value.split(':').map(Number);
      const incrementMinutes = Number(increment);
      const totalMinutes = hours * 60 + minutes + incrementMinutes;
      const newHours = Math.floor(totalMinutes / 60);
      const newMinutes = totalMinutes % 60;
      const _newTime = `${String(newHours).padStart(2, '0')}:${String(newMinutes).padStart(2, '0')}`;
      let newTime = getTime[1] ? _newTime + ' ' + getTime[1] : _newTime;

      // Manage cache size before adding new entry
      if (this.timeCache.size >= this.MAX_CACHE_SIZE) {
        const firstKey = this.timeCache.keys().next().value;
        this.timeCache.delete(firstKey);
      }

      // Add to cache and set attribute
      this.timeCache.set(cacheKey, newTime);
      event.target.setAttribute('data-value', newTime);
    },
    hideNumber(event) {
      event.target.removeAttribute('data-value');
    },
    hadleCurrentViewClick(params) {
      this.$emit('current-view-update', params);
    },
    handleAppointmentClick(appointment) {
      this.handleAppointmentSelect(appointment);
    },
    handleBlockTimeClick(detail) {
      this.handleBlockTimeSelect(detail);
    },
    handleCreateNewApptClick(staff, time, count) {
      this.createNewAppt({
        'staff': staff,
        'time': moment(time, "hh:mm A").add(count, 'minutes').format("hh:mm A")
      });
    },
    checkBlockTime(time, count) {
      let newTime = moment(time, "hh:mm A").add(count, 'minutes').format("hh:mm A");
      return this.haveBlockTime(this.childItem, newTime);
    },
    initializeTimeRows() {
      const slotSize = 10;
      let time = moment(this.item.time, "hh:mm A").format("mm");
      const upper = 60 - time;
      let slot = 0;
      this.timeRowsArr = [];

      while (slot < upper) {
        let newTime = moment(this.item.time, "hh:mm A").add(slot, 'minutes');
        if (newTime.isBefore(this.endTime)) {
          this.timeRowsArr.push(slot);
        }
        slot = slot + slotSize;
      }
    },
    fetchAppointments() {
      // Store in local data instead of mutating prop
      this.localAppointments = this.haveAppointment(this.childItem, this.item.time) || [];
    },
    // Clear cache when time changes
    clearTimeCache() {
      this.timeCache.clear();
    }
  },
  mounted() {
    this.initializeTimeRows();
    this.fetchAppointments();
  },
  watch: {
    // Update watchers to use local appointments
    appointments: {
      immediate: true,
      handler() {
        this.fetchAppointments();
        this.appointmentsKey++;
      }
    },
    blockTime: {
      immediate: true,
      handler() {
        this.fetchAppointments();
        this.appointmentsKey++;
      }
    },
    childItem() {
      this.fetchAppointments();
    },
    'item.time'() {
      this.clearTimeCache();
      this.initializeTimeRows();
      this.fetchAppointments();
      this.precalculateTimes(); // Recalculate if time changes
    }
  }
}
</script>

<template>
  <div class="calendar-time-row-box">
    <div class="calendar-time-row-box break-time">
      <div v-for="_item in timeRowsArr" :key="_item"
        :class="[_item === '0' && 'bt-none', { 'block-time': checkBlockTime(item.time, _item) }]" 
        class="time-row-lines"
        :ref="'timeSlot' + _item"
        @mouseover="(e) => showNumber(e, _item)"
        @mouseout="hideNumber" 
        @click="() => {
          handleCreateNewApptClick(childItem, item.time, _item);
          hadleCurrentViewClick('new-appointment');
        }" />
    </div>

    <template v-for="appointment in computedAppointments" :key="appointment.id + '-' + appointmentsKey">
      <AppointmentCard v-if="appointment.type == 'appointment'" :appointment="appointment"
        :handleAppointmentSelected="handleAppointmentClick" @current-view-update="hadleCurrentViewClick" />

      <BlockTimeCard v-else :appointment="appointment" :handleBlockTimeClick="handleBlockTimeClick"
        @current-view-update="hadleCurrentViewClick" />
    </template>
  </div>
</template>

<style scoped>
.calendar-time-row-box {
  height: 10rem;
  min-width: 10rem;
  align-self: center;
  border: .1rem solid#e9ecef;
  display: flex;
  border-left: none;
  border-top: none;
  flex-direction: column;
  justify-content: space-between;
  cursor: pointer;
  flex: 1;
  position: relative;
}

.max-width {
  max-width: 16rem;
}

.break-time {
  border-color: #dee2e6;
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
}

.time-row-lines {
  flex: 1;
  border-top: .1rem solid #566A7F33;
  width: 100%;
  position: relative;
}

.block-time::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: repeating-linear-gradient(-45deg, transparent, transparent 1px, #dee2e6 1px, #dee2e6 1.2px);
  z-index: 1;
}

.bt-none {
  border-top: none;
}

.time-row-lines::after {
  content: attr(data-value);
  opacity: 0;
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #EFEFFF;
  color: #071c4d;
  font-size: 1.2rem;
  font-weight: 700;
}

.time-row-lines:hover::after {
  opacity: 1;
  z-index: 1;
}

@media (max-width:950px) {
  .calendar-time-row-box {
    height: 8.5rem;
  }

  .max-width_ {
    min-width: 10rem;
  }
}
</style>