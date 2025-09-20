<template>
  <div v-if="CalendarStore.showUploadImg" class="side-bar-container staff-sidebar appointment-sidebar">
    <v-card style="height: 100vh">
      <div class="sidebar-header">
        <v-icon @click="handleCurrentViewClick('calendar')" icon="mdi-close" size="24" color="#566A7F"></v-icon>
        <p class="card-title-text">New Client Form Settings</p>
        <p />
      </div>
      <div class="sidebar-card-content">
        <div class="list__container">
          <ul>
            <div class="list__items" style="margin-top: 0rem">
              <div style="position: relative">
                <div class="circle" @click="select__bg = 'background-active'"
                  :class="select__bg === 'background-active' && 'bg-active'">
                  <v-icon class="circle-icon" icon="mdi-check" width="10" @click="select__bg = 'background-active'"
                    :class="select__bg === 'background-active' && 'circle-icon-active'">
                  </v-icon>
                </div>
              </div>
              <li class="list__text">
                Form is not required <br />
                <span class="list__Text">
                  This form is not designated for a specific service or time frame. Clients are not required to complete
                  it.
                </span>
              </li>
            </div>
            <div class="list__items">
              <div style="position: relative">
                <div class="circle" @click="select__bgTwo = 'background-active'"
                  :class="select__bgTwo === 'background-active' && 'bg-active'">
                  <v-icon class="circle-icon" icon="mdi-check" width="10" @click="select__bgTwo = 'background-active'"
                    :class="select__bgTwo === 'background-active' &&
                      'circle-icon-active'">
                  </v-icon>
                </div>
              </div>
              <li class="list__text">
                Form is required each time an appointment is booked <br />
                <span class="list__Text">
                  Client must complete this form when a new appointment is scheduled.
                </span>
              </li>
            </div>
            <div class="list__items">
              <div style="position: relative">
                <div class="circle" @click="select__bgThree = 'background-active'" :class="select__bgThree === 'background-active' && 'bg-active'
                  ">
                  <v-icon class="circle-icon" icon="mdi-check" width="10" @click="select__bgThree = 'background-active'"
                    :class="select__bgThree === 'background-active' &&
                      'circle-icon-active'">
                  </v-icon>
                </div>
              </div>
              <li class="list__text">
                Form is required only the first time an appointment is booked
                <br />
                <span class="list__Text">
                  Client must complete this form when a new appointment is scheduled.
                </span>
              </li>
            </div>
            <div class="list__items">
              <div style="position: relative">
                <div class="circle" @click="select__bgFour = 'background-active'"
                  :class="select__bgFour === 'background-active' && 'bg-active'">
                  <v-icon class="circle-icon" icon="mdi-check" width="10" @click="select__bgFour = 'background-active'"
                    :class="select__bgFour === 'background-active' &&
                      'circle-icon-active'
                      ">
                  </v-icon>
                </div>
              </div>
              <li class="list__text">
                Form is required only the first time an appointment is booked
                <br />
                <span class="list__Text">
                  Client must complete this form when a new appointment is scheduled.
                </span>
              </li>
            </div>
            <div class="list__items">
              <div style="position: relative">
                <div class="circle" @click="select__bgFive = 'background-active'"
                  :class="select__bgFive === 'background-active' && 'bg-active'">
                  <v-icon class="circle-icon" icon="mdi-check" width="10" @click="select__bgFive = 'background-active'"
                    :class="select__bgFive === 'background-active' &&
                      'circle-icon-active'
                      ">
                  </v-icon>
                </div>
              </div>
              <li class="list__text">
                Form is required only the first time an appointment is booked
                <br />
                <span class="list__Text">
                  Client must complete this form when a new appointment is scheduled.
                </span>
              </li>
            </div>
          </ul>
        </div>
        <div class="list__container list__container--">
          <ul>
            <div class="list__items" style="margin-top: 1.5rem">
              <div style="position: relative">
                <div class="circle" @click="select__bgSix = 'background-active'"
                  :class="select__bgSix === 'background-active' && 'bg-active'">
                  <v-icon class="circle-icon" icon="mdi-check" width="10" @click="select__bgSix = 'background-active'"
                    :class="select__bgSix === 'background-active' &&
                      'circle-icon-active'">
                  </v-icon>
                </div>
              </div>
              <li class="list__text list__Text">
                Form is required only for the following services :
                <br />
                <span class="list__textSpan-" @click="handleCurrentView('uploadImgTwo')">Add Services
                </span>
              </li>
              <FormSelectServiceModal @current-view-update="currentViewHandle" />
            </div>
            <div class="list__items" style="margin-top: 1.5rem">
              <div style="position: relative">
                <div class="circle" @click="select__bgSeven = 'background-active'" :class="select__bgSeven === 'background-active' && 'bg-active'
                  ">
                  <v-icon class="circle-icon" icon="mdi-check" width="10" @click="select__bgSeven = 'background-active'"
                    :class="select__bgSeven === 'background-active' &&
                      'circle-icon-active'">
                  </v-icon>
                </div>
              </div>
              <li class="list__text list__Text">
                Send clients a copy of their responses by email
              </li>
            </div>
          </ul>
        </div>
      </div>
    </v-card>
    <div class="select-service-btn-container">
      <v-btn color="#002478" class="select-service-btn">
        <p>Save Changes</p>
      </v-btn>
    </div>
  </div>
</template>

<script setup>
import FormSelectServiceModal from "./FormSelectServiceModal.vue";
import { useCalendar } from "~/store/calendar";

const emit = defineEmits(["current-view-update"]);
const CalendarStore = useCalendar();

const select__bg = ref(false);
const select__bgTwo = ref(false);
const select__bgThree = ref(false);
const select__bgFour = ref(false);
const select__bgFive = ref(false);
const select__bgSix = ref(false);
const select__bgSeven = ref(false);

const handleCurrentViewClick = (params) => {
  CalendarStore.showUploadImg = !CalendarStore.showUploadImg;
  emit("current-view-update", params);
};
</script>

<script>
export default {
  data() {
    return {
      calendarStore: useCalendar(),
    };
  },
  methods: {
    handleCurrentView(params) {
      if (params === "uploadImgTwo") {
        this.calendarStore.showUploadImgTwo = !this.calendarStore.showUploadImgTwo;
      }
      this.$emit("currentView", params);
    },
  },
};
</script>

<style scoped src="../../pages/new-appointment.css" />
<style scoped src="../../pages/client/client.css" />
<style scoped>
.sidebar-header {
  padding: 1.5rem !important;
  background: #fff;
  box-shadow: 0px 1px 4px 0px rgba(0, 0, 0, 0.25);
}

.sidebar-card-content {
  height: 100vh;
  padding-bottom: 12rem;
}

.admin-container {
  padding: 0.5rem 1rem;
}

.notification-dropdown {
  padding: 1rem;
  padding-top: 1rem;
}

.detail {
  padding: 1rem 0.5rem;
  margin-bottom: 0.5rem;
}

ul {
  list-style: none;
}

.list__items {
  display: flex;
  column-gap: 1rem;
  margin-top: 2.5rem;
}

.list__container {
  padding: 1rem 3rem !important;
}

.list__container-- {
  border-top: 1px solid #566a7f !important;
  margin-top: 1rem !important;
}

.list__text {
  color: #444053;
  font-size: 1.25rem;
  font-weight: 500;
}

.list__Text {
  color: #566a7f;
  font-size: 1rem;
  font-weight: 400;
}

.bg-active {
  background-color: #002478 !important;
  padding: 0.1rem;
}

.circle {
  width: 1.8rem;
  height: 1.8rem;
  border: 1px solid #002478;
}

.circle-icon {
  color: #fff;
}

.circle-icon-active {
  color: #fff;
}

.list__textSpan- {
  color: #0062ff;
  font-size: 0.75rem;
  font-weight: 400;
  text-decoration-line: underline;
  cursor: pointer;
}
</style>