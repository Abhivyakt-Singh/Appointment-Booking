<!-- Appointment Card Component -->
<!-- Displays individual appointment details in a card format with status, timing, and location information -->
<template>
  <!-- Main appointment card container, only shown for appointments with status < 4 -->
  <div v-ripple class="d-flex align-center justify-space-between border rounded appointment-card mb-4"
    v-if="appointment?.status < 4" @click="handleAppointmentSelect(appointment)">
    <div class="d-flex align-center flex-1 cardMain_" v-if="appointment">
      <!-- Date display section showing day, date and month -->
      <div class="mr-2 text-center date-text">
        <p class="today-text">{{ formatDate(appointment.date).format("dddd") }}</p>
        <h3 class="current-date">{{ getDate() }}</h3>
        <h3 class="time-text fontW-B">{{ getMonth(appointment.date) }}</h3>
      </div>
      <!-- Colored border strip indicating service category -->
      <div class="pink-border mr-2"
        :style="{ background: appointment?.appointment_services?.[0]?.service?.color || 'var(--pink-border)' }" />

      <!-- Appointment details section -->
      <div class="flex-1">
        <!-- Status and location information -->
        <div class="status-box">
          <!-- Appointment status indicator -->
          <div class="appointment-status">
            <p class="rounded-pill">
              {{ appointment.status === 1 ? "CONFIRM" : (appointment.status === 2 ? "FINISHED" : (appointment.status ===
                3 ? "NO SHOW" : (appointment.status === 4 ? "Pending" : "Failed"))) }}
            </p>
          </div>
          <!-- Location display with icon -->
          <div v-if="showLoc" class="svg-box">
            <div v-html="ILoc4" />
            <p class="location-text capitalize-first">{{ getLocName(appointment.location_id) }}</p>
          </div>
        </div>
        <!-- Service name and price section -->
        <div class="row-center-sb">
          <h3 class="appointment-name capitalize-first">{{ appointment.appointment_services[0]?.service?.name }}</h3>
          <div class="price-container">
            <h5 class="price_">{{ businessState?.currency }}{{ appointment?.amount }}</h5>
            <!-- Context-specific action buttons -->
            <v-icon v-if="context && context == 'quick-sale'" icon="mdi-close" size="24" color="#002478"
              @click="handleAppointmentRemove" />
            <v-icon v-if="!context" icon="mdi-chevron-right" size="24" color="#002478" />
          </div>
        </div>
        <!-- Duration and timing details -->
        <div class="duration-box">
          <p class="min-text">
            {{ appointment.appointment_services[0]?.durtion }} min
          </p>
          <p class="time-text">({{ startTime(appointment?.appointment_services[0]?.start_time) }}</p>
          <p class="time-text">
            {{ endTime(
              appointment?.appointment_services[0]?.start_time,
              appointment.appointment_services[0]?.durtion
            ) }})
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// State for business currency information
const businessState = ref('');

// Fetch business currency from localStorage on component mount
onBeforeMount(() => {
  const currency = localStorage.getItem("business");
  businessState.value = JSON.parse(currency || {});
})
</script>

<script>
import { ILoc4 } from "~/assets/svg/svgs";
import moment from "moment";
import { useLocationStore } from "@/store/location";

export default {
  props: {
    context: { type: String },  // Context identifier for component behavior
    appointment: { type: Object },  // Appointment data object
    // locations: { type: Array, required: true },  // Available locations array
    handleAppointmentSelect: Function,  // Callback for appointment selection
    handleAppointmentRemove: Function,  // Callback for appointment removal
    showLoc: { default: true }  // Toggle for location display
  },
  data() {
    return {
      locationStore: useLocationStore()
    }
  },
  methods: {
    // Navigation handler
    handleCurrentView(params) {
      this.$emit("current-view-update", params);
    },
    // Date formatting utilities
    getDate() {
      const date = new Date(this.appointment.date);
      const day = date.getDate();
      return day;
    },
    formatDate(time) {
      return moment(time);
    },
    startTime(time) {
      return moment(time, "hh:mm A").format("hh:mm A");
    },
    endTime(time, duration) {
      return moment(time, "hh:mm A").add(duration, "minutes").format("hh:mm A");
    },
    getMonth(date) {
      return moment(date).format("MMMM")
    },
    // Location name resolver
    getLocName(id) {
      let locationName = "";
      if (this.locations && this.locations.filter((e) => e.id == id).length > 0) {
        locationName = this.locations.filter((e) => e.id == id)[0].name;
      }
      return locationName;
    },
  },
  computed: {
    // Computed property for locations
    locations() {
      return this.locationStore.filteredLocations;
    }
  },
};
</script>

<style scoped src="../../../pages/new-appointment.css" />
<style scoped>
.duration-box {
  display: flex;
  column-gap: 1.12rem;
}

.price-container {
  display: flex;
  align-items: center;
  column-gap: 0.5rem;
}

.appointment-status {
  background-color: #a6ff9e;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 6rem;
  border-radius: 0.4rem;
  margin-bottom: 0.4rem;
  padding: 0.1rem;
}

.rounded-pill {
  font-size: 1rem;
}

.price_ {
  margin-top: 0 !important;
  font-size: 1.6rem;
  color: #002478;
}

.appointment-card {
  padding: 0.5rem 1rem;
  border-radius: 0.5rem !important;
  cursor: pointer;
}

.appointment-card:hover {
  background-color: #eef3ff;
}

.date-text {
  padding: 0.5rem 0.2rem;
}

.appointment-name {
  margin-bottom: 0.69rem;
  color: var(--primary-color);
  font-size: var(--font-size-medium);
  font-weight: var(--font-weight-bold);
}

.appointment-status {
  margin-bottom: 0 !important;
}

.min-text {
  color: var(--text-color);
  font-size: var(--font-size-small);
  font-weight: var(--font-weight-normal);
}

.time-text {
  color: var(--black-text-color);
  font-size: var(--font-size-small);
  font-weight: var(--font-weight-normal);
}

.fontW-B {
  font-weight: var(--font-weight-medium);
}

.today-text {
  color: var(--black-text-color);
  font-size: var(--font-size-x-small);
  font-weight: var(--font-weight-medium);
}

.current-date {
  color: var(--black-text-color);
  font-size: var(--font-size-large);
  font-weight: var(--font-weight-medium);
}

.status-box {
  display: flex;
  column-gap: 1.25rem;
  margin-bottom: 0.56rem;
  justify-content: space-between;
}

.svg-box {
  display: flex;
  align-items: center;
}

.location-text {
  color: #002478;
  font-size: 1.2rem;
  font-weight: var(--font-weight-medium);
}

.capitalize-first::first-letter {
  text-transform: uppercase;
}

.cardMain_ {
  display: grid !important;
  grid-template-columns: 6fr 1fr 38fr;
}

@media (max-width: 950px) {
  .appointment-card {
    padding: 0.5rem;
  }

  .location-text {
    font-size: var(--font-size-x-small);
  }

  .time-text {
    font-size: var(--font-size-x-small);
  }

  .min-text {
    font-size: var(--font-size-x-small);
  }

  .price_ {
    font-size: var(--font-size-small);
    font-weight: var(--font-weight-x-bold);
  }

  .appointment-status {
    width: 5rem;
    padding: 0.1rem;
  }

  .rounded-pill {
    font-size: 0.8rem;
  }

  .appointment-name {
    font-size: var(--font-size-small);
    font-weight: var(--font-weight-semibold);
    margin-bottom: 0;
  }

  .date-text h3 {
    font-size: var(--font-size-x-small);
  }

  .current-date {
    font-size: 1.4rem !important;
    color: #566a7f;
  }

  .cardMain_ {
    grid-template-columns: 10fr 1fr 38fr;
  }
}
</style>