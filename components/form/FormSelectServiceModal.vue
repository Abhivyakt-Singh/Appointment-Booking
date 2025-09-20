<template>
  <div v-if="CalendarStore.showUploadImgTwo" class="side-bar-container staff-sidebar appointment-sidebar">
    <v-card style="height: 100vh">
      <div class="sidebar-header">
        <v-icon @click="handleCurrentViewClickTwo('calendar')" icon="mdi-keyboard-backspace" size="24"
          color="#566A7F"></v-icon>
        <p class="card-title-text text-center">Select Services</p>
        <p />
      </div>
      <div class="sidebar-card-content">
        <div class="list__container">
          <div class="search-container my-4 mx-16 pl-2">
            <v-icon icon="mdi-magnify" size="22" color="#566A7F"></v-icon>
            <input placeholder="Search Service" type="search" />
          </div>
          <div class="selectAllText">
            <div style="position: relative">
              <div class="circle" @click="select__bg = 'background-active'"
                :class="select__bg === 'background-active' && 'bg-active'">
                <v-icon class="circle-icon" icon="mdi-check" width="10" @click="select__bg = 'background-active'"
                  :class="select__bg === 'background-active' && 'circle-icon-active'
                    ">
                </v-icon>
              </div>
            </div>
            <h2 class="selectAll__Text">Select All</h2>
          </div>
        </div>
      </div>
    </v-card>
    <div class="form-select-service-btn-container">
      <v-btn color="#002478" class="">
        <p>Select (3)</p>
      </v-btn>
    </div>
  </div>
</template>

<script setup>
const emit = defineEmits(["current-view-update"]);
import { useCalendar } from "~/store/calendar";

const CalendarStore = useCalendar();
const select__bg = ref(false);

const handleCurrentViewClickTwo = (params) => {
  CalendarStore.showUploadImgTwo = !CalendarStore.showUploadImgTwo;
  emit("current-view-update", params);
};
</script>

<style scoped src="../../pages/client/client.css" />
<style scoped src="../../pages/services/services.css" />
<style scoped>
.text-center {
  justify-content: center;
}

.select-service-btn-container {
  display: none !important;
}

.sidebar-header {
  padding: 1.5rem !important;
  background: #fff;
  box-shadow: 0px 1px 4px 0px rgba(0, 0, 0, 0.25);
  display: grid;
  align-items: center;
  grid-template-columns: 1fr 5fr 1fr;
}

.sidebar-card-content {
  height: 100vh;
  padding-bottom: 12rem;
}

ul {
  list-style: none;
}

.list__container {
  padding: 1rem 3rem !important;
}

.list__container-- {
  border-top: 1px solid #566a7f !important;
  margin-top: 1rem !important;
}

.bg-active {
  border-radius: 100%;
  background-color: #002478 !important;
  padding: 0.1rem;
}

.circle {
  width: 1.8rem;
  height: 1.8rem;
  border-radius: 100%;
  border: 1px solid #002478;
}

.circle-icon {
  color: #fff;
}

.circle-icon-active {
  color: #fff;
}

.form-select-service-btn-container {
  background-color: #fff;
  border-top: 0.1rem solid var(--font-color);
  position: sticky;
  bottom: 0;
  right: 0;
  display: flex;
  padding: 0.8rem 1.2rem;
  flex-direction: column !important;
  align-items: flex-end !important;
  z-index: 111;
}

.selectAllText {
  display: flex;
  align-items: center;
  column-gap: 2rem;
  margin-top: 2rem;
}

.selectAll__Text {
  color: #002478;
  font-size: 1.25rem;
  font-weight: 600;
}

.service-row_ {
  display: flex;
  align-items: center;
  padding: 1rem !important;
  margin-top: 0.5rem;
}

.service-container {
  background-color: #fff;
  margin: 1rem 0.5rem;
  border-radius: 0.5rem;
  box-shadow: 0px 1px 6px 0px #00000040;
}

:deep(.v-card--variant-elevated) {
  box-shadow: none;
  border-radius: none !important;
}
</style>