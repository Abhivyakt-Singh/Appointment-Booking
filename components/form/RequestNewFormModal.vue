<template>
  <div v-if="CalendarStore.showNewForm" class="side-bar-container staff-sidebar appointment-sidebar">
    <v-card style="height: 100vh">
      <div class="sidebar-header">
        <v-icon @click="handleCurrentViewClick('calendar')" icon="mdi-keyboard-backspace" size="24"
          color="#566A7F" />
        <p class="card-title-text">Request New Form</p>
        <p />
      </div>
      <div class="sidebar-card-content">
        <div class="notification-dropdown">
          <h2>Request New Form</h2>
        </div>
      </div>
    </v-card>
  </div>
</template>

<script setup>
const emit = defineEmits(["current-view-update"]);
import { useCalendar } from "~/store/calendar";

const CalendarStore = useCalendar();

const handleCurrentViewClick = (params) => {
  CalendarStore.showNewForm = !CalendarStore.showNewForm;
  emit("current-view-update", params);
};
</script>

<style scoped src="../../pages/new-appointment.css" />
<style scoped src="../../pages/client/client.css" />
<style scoped>
.notification-dropdown {
  padding: 1rem;
  padding-top: 1rem;
}
</style>