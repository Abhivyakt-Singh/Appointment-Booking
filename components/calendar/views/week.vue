<template>
  <div>
    <div v-for="item in timeRows" class="calendar-time-row-container">
      <div class="time-card">
        <p class="time-text">{{ item?.time }}</p>
      </div>
      <template :key="`${childItem}-${appointmentsKey}`" v-for="childItem in DatesArr">
        <CalendarTimeCard
          :childItem="childItem" 
          :item="item" 
          :haveAppointment="haveAppointment"
          :handleAppointmentSelect="handleAppointmentSelect" 
          :handleBlockTimeSelect="handleBlockTimeSelect"
          :createNewAppt="createNewAppt" 
          :haveBlockTime="haveBlockTime" 
          :endTime="endTime"
          :appointments="appointments"    
          :blockTime="blockTime"
        />
      </template>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    updatedTimeRows: Array,
    DatesArr: Array,
    haveAppointment: Function,
    createNewAppt: Function,
    handleAppointmentSelect: Function,
    handleBlockTimeSelect: Function,
    haveBlockTime: Function,
    timeZone: String,
    endTime: Object,
    staffName: String,
    appointments: {
      type: Array,
      default: () => []
    },
    blockTime: {
      type: Array,
      default: () => []
    },
  },
  emits: ['time-hover'],
  data() {
    return {
      timeRows: [],
      appointmentsKey: 0,
    };
  },
  watch: {
    appointments: {
      handler() {
        this.appointmentsKey++;
      },
      deep: true
    },
    staffName() {
      this.appointmentsKey++;
    }
  },
  mounted() {
    this.timeRows = this.updatedTimeRows;
  },
};
</script>

<style scoped src="../../../assets/css/calendar.css" />