<script>
import moment from 'moment';

export default {
  props: {
    listAppointments: Function,
    handleAppointmentSelect: Function,
    handleBlockTimeSelect: Function,
  },
  methods: {
    handleAppointmentClick(appointment) {
    // Handle appointment click
      this.handleAppointmentSelect(appointment)
    },
    handleBlockTimeClick(id) {
      // Handle block time click
      this.handleBlockTimeSelect(id)
    },
    // Get start and end time
    getStartEndTime(startTime, endTime) {
      const startTime_ = moment(startTime, "HH:mm:ss").format("hh:mm A");
      const endTime_ = moment(endTime, "HH:mm:ss").format("hh:mm A");
      return `${startTime_ + " - " + endTime_}`
    },
    // Get background color: If cond (condition) is true then get staff color else get service color, if both are null then return #E5FFC9
    getBackGroundColor(cond, appointment) {
      return cond ? (appointment.appointment_services[0].staff ? appointment.appointment_services[0].staff.color : '#E5FFC9') : (appointment.appointment_services[0].service ? appointment.appointment_services[0].service.color : '#E5FFC9')
    },
    // Get date: If days is true then get day in `dddd` format else get date in `MMM DD YYYY` format
    getDate(date, days) {
      return days ? moment(date).format('dddd') : moment(date).format('MMM DD YYYY');
    },
    // Get dark color based on given color
    getDarkColor(color) {
      let darkColor = '#82A859';
      if (color == '#FBD4D4') {
        darkColor = '#F86161';
      } else if (color == '#E5FFC9') {
        darkColor = '#82A859';
      } else if (color == '#FFFBD7') {
        darkColor = '#FFDA16';
      } else if (color == '#FED5ED') {
        darkColor = '#FB60BB';
      } else if (color == '#DDFFD6') {
        darkColor = '#28CD03';
      } else if (color == '#FFEAD1') {
        darkColor = '#F79015';
      } else if (color == '#D1FBFF') {
        darkColor = '#1ABCCC';
      } else if (color == '#E4DFFF') {
        darkColor = '#8679D0';
      } else if (color == '#DAE1F0') {
        darkColor = '#566A7F';
      } else if (color == '#D2E3FF') {
        darkColor = '#2765CB';
      } else if (color == '#FFD4F1') {
        darkColor = '#BB298A';
      } else if (color == '#F3D9FF') {
        darkColor = '#A156C4';
      }
      return darkColor;
    },
    // Format time: `h:mm A` format
    formatTime(time) {
      return moment(time, "HH:mm").format("h:mm A");
    }
  }
}
</script>

<template>
  <div class="list-card-container">
    <template v-for="dateKey in Object.keys(listAppointments())" v-if="Object.keys(listAppointments()).length > 0"
      :key="dateKey">
      <div class="appointment-container">
        <!-- Date -->
        <div class="list-date-container">
          <h4>{{ getDate(dateKey) }}</h4>
          <h4>{{ getDate(dateKey, true) }}</h4>
        </div>
        <!-- Appointments -->
        <template v-for="appointment in listAppointments()[dateKey].appt">
          <div class="appointment-card" :style="{
            backgroundColor: getBackGroundColor(listAppointments()[dateKey].isBackgroundStaff, appointment),
            'border-left': '.5rem solid' + getDarkColor(getBackGroundColor(listAppointments()[dateKey].isBackgroundStaff, appointment))
          }" v-if="appointment?.appointment_services[0]" @click="handleAppointmentClick(appointment)">
            <div class="time-container">
              <p class="time">
                {{ getStartEndTime(appointment?.appointment_services[0]?.start_time,
                  appointment?.appointment_services[0]?.end_time) }}
              </p>
            </div>
            <div>
              <h5 class="service-name" :style="{
                color: getDarkColor(getBackGroundColor(listAppointments()[dateKey].isBackgroundStaff, appointment))
              }">
                {{ appointment?.appointment_services[0]?.service?.name }}
              </h5>
              <p class="client-name" :style="{
                color: getDarkColor(getBackGroundColor(listAppointments()[dateKey].isBackgroundStaff, appointment))
              }">
                By {{ appointment?.appointment_services[0]?.staff.name }}
              </p>
            </div>
          </div>
        </template>
        <!-- Block Time -->
        <template v-for="appointment in listAppointments()[dateKey].blockTime">
          <div class="appointment-card" @click="handleBlockTimeClick(appointment.id)">
            <div class="time-container">
              <p class="time">
                {{ `${formatTime(appointment?.start_time)} -
                ${formatTime(appointment?.end_time)}` }}
              </p>
            </div>
            <div>
              <h5 class="service-name">Block Time</h5>
              <p class="client-name">{{ appointment.description }}</p>
              <p class="client-name" :style="{
              }">By {{ appointment?.staff?.name }}</p>
            </div>
          </div>
        </template>
      </div>
    </template>
    <!-- No Appointments available, then show no available appointments message -->
    <template v-else>
      <div class="no-appt-show">
        <div class="logo-app">
          <img src="https://salonnz-test-bucket.s3.amazonaws.com/images/AdminImg/no-appointment.png" alt="">
        </div>
        <div class="content">No Available Appointments</div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.list-card-container {
  margin: 1rem;
  background-color: #fff;
  height: 88vh;
  border-radius: .5rem;
  box-shadow: 0px 1px 4px rgba(0, 0, 0, 0.25);
  overflow: scroll;
}
.no-appt-show {
  height: 100%;
  width: 100%;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
  justify-content: center;
}
.content {
  font-size: 1.8rem;
  font-weight: 600;
  color: #002478;
}
.header {
  padding: 1rem 2.5rem;
  border-bottom: .1rem solid #E2E2EA;
}
.header h5 {
  font-size: 1.6rem;
  color: #535252;
}
.appointment-card {
  background-color: #e9ecef;
  padding: .5rem .8rem;
  border-left: .3rem solid #82C43C;
  margin-top: 1rem;
}
.list-date-container {
  width: auto;
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  border-bottom: .1rem solid #E2E2EA;
  padding: .5rem 0rem;
}
@media (max-width:600px) {
  .list-date-container {
    width: 100%;
    justify-content: space-between;
    padding: .5rem 0rem;
  }
}
.list-date-container h4 {
  color: #535252;
  font-size: 1.8rem;
}
.time-container {
  padding-bottom: .2rem;
}
.time {
  color: #002478;
  font-size: 1.2rem;
  font-weight: 500;
}
.service-name {
  color: #82C43C;
  font-size: 1.4rem;
  font-weight: 500;
}
.client-name {
  font-size: 1.2rem;
  font-weight: 400;
  color: #82C43C;
}
.appointment-container {
  padding: 1rem 2rem;
}
@media (max-width:950px) {
  .time {
    font-size: 1rem;
  }
  .service-name {
    font-size: 1.05rem;
  }
  .client-name {
    font-size: 1rem;
  }
  .list-date-container h4 {
    font-size: 1.2rem;
  }
  .list-card-container {
    box-shadow: none;
  }
  .appointment-container {
    padding: 1rem 0;
  }
}
</style>