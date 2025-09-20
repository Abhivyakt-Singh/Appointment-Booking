<template>
  <div class="main">
    <div class="header-container">
      <div class="working-hour-header">
        <div class="right-side">
          <div class="calendar-header-col date-selector flex2">
            <div class="date-picker-container">
              <div @click="handlePrevDate" class="icon">
                <v-icon icon="mdi-chevron-left" size="30" color="#002478" />
              </div>
              <div @click="handleCurrentDate" class="date-container today">
                <span>Today</span>
              </div>
              <div class="date-container picker">
                <span>
                  {{ moment(currentWeekStart).format("MMM Do") + " - " + moment(currentWeekEnd).format("MMM Do YY") }}
                </span>
              </div>
              <div @click="handleNxtWeek" class="icon">
                <v-icon icon="mdi-chevron-right" size="30" color="#002478" />
              </div>
            </div>
            <div v-if="isMobile" class="cross-container">
              <v-icon @click="router.go(-1)" icon="mdi-close" size="26" color="#566A7F" />
            </div>
          </div>
        </div>
      </div>
    </div>
    <MobileHeader title="Settings" toPage="/" />
    <div class="card-container working-hour">
      <div class="card-main">
        <div class="container-main">
          <div class="date-slot" :style="!isMobile && 'width:100%'">
            <div class="blank">
              <div class="map-maker">
                <LocationModal @getSelectedLoctionEmit="getSelectedLoctionEmit" />
              </div>
            </div>
            <div class="time">
              <div v-for="(weekCol, index) in currentWeekCols" :key="index" class="width">
                {{ weekCol.date }}
              </div>
            </div>
          </div>
          <div class="business-hour-header__">
            <div class="business-shifts">
              <div class="business-hour">
                <div class="business-hour-name">
                  <span>Business<br />
                    Hours</span>
                  <div>
                    <p>W 45h</p>
                    <p>M 204h</p>
                  </div>
                </div>
                <div class="pencil-bottom-">
                  <v-icon class="business-hour-icon" icon="mdi-pencil" size="18" @click="enableBusinessShift(0, -1)" />
                </div>
              </div>
              <div class="shift-slot" v-for="(hour, ind) in businessHours" :key="ind">
                <div class="width shift">
                  <p class="text-right">
                    <v-icon icon="mdi-pencil" size="18" @click="enableDayEdit(hour.id, ind, 0, -1)" />
                  </p>
                  <div v-if="hour.open == 1">
                    <p>{{ hour.start_time }}</p>
                    <p>{{ hour.end_time }}</p>
                    <small>{{ durationConvert(hour.duration, 0, 0, 0) }} Hrs</small>
                  </div>
                  <div v-if="hour.open == 0">
                    <p>No Shift</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Staff Working Hours -->
          <div class="business-shifts working-shift" v-for="staff in staffList" :key="staff.id">
            <div class="business-hour">
              <div class="business-hour-name">
                <span>{{ staff.name }}</span>
                <div>
                  <p>W 45h</p>
                  <p>M 204h</p>
                </div>
              </div>
              <div class="pencil-bottom-">
                <v-icon class="business-hour-icon" icon="mdi-pencil" size="18"
                  @click="enableBusinessShift(1, staff.id)" />
              </div>
            </div>
            <div class="shift-slot" v-for="(hour, ind) in staff.working_hour" :key="ind">
              <div class="width shift">
                <p class="text-right">
                  <v-icon icon="mdi-pencil" size="18" @click="enableDayEdit(hour.id, ind, 1, staff.id)" />
                </p>
                <div v-if="hour.open == 1">
                  <p>{{ hour.start_time }}</p>
                  <p>{{ hour.end_time }}</p>
                  <small>{{ durationConvert(hour.duration, 0, 0, 0) }} Hrs</small>
                </div>
                <div v-if="hour.open == 0">
                  <p> No Shift </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- View Business Hours Complete Shift -->
    <div class="side-bar-container business-sidebar-hours" v-if="isEditBussinessHours">
      <v-card style="height:100vh">
        <div class="sidebar-header">
          <p />
          <p class="card-title-text">
            Edit . {{ editType === 0 ? "Business Hours" : currentStaff.name
            }}<br />
            <span class="card-title-subtext">
              {{ moment(currentWeekStart).format("ddd DD MMM,YYYY") + " - " +
                moment(currentWeekEnd).format("ddd DD MMM,YYYY") }}
            </span>
          </p>
          <v-icon icon="mdi-close" size="24" color="#566A7F" @click="() => {
            isEditBussinessHours = false;
            errors = {};
          }" />
        </div>
        <div>
          <v-table class="business-table business-hour-table">
            <tbody v-for="(hour, index) in editBusinessShift" :key="index">
              <tr>
                <td>
                  <v-checkbox class="no-wrap" :label="hour.day.toUpperCase()" v-model="hour.open" :true-value="1"
                    :false-value="0" @click="hour.breaks = []" />
                </td>
                <td>
                  <v-select class="select-input" density="comfortable" label="" color="#002478" :items="timeDuration"
                    variant="outlined" :disabled="!hour.open" v-model="hour.start_time" />
                </td>
                <td>
                  <v-select class="select-input" density="comfortable" label="" color="#002478" :items="timeDuration"
                    variant="outlined" :disabled="!hour.open" v-model="hour.end_time" />
                </td>
                <h3 style="color: red; font-weight: bold">
                  {{ errors?.[hour.day]?.message }}
                </h3>

              <tr v-for="(break_time, indexBreak) in hour.breaks" :key="indexBreak">
                <td>Break</td>
                <td>
                  <v-select class="select-input active" density="comfortable" label="" color="#002478"
                    :items="timeDuration" variant="outlined" v-model="break_time.break_start" />
                </td>
                <td>
                  <v-select class="select-input" density="comfortable" label="" color="#002478" :items="timeDuration"
                    variant="outlined" v-model="break_time.break_end" />
                </td>
              </tr>
              </tr>
            </tbody>
          </v-table>
        </div>
        <div class="select-service-btn-container saveBusinessHours-btn">
          <v-btn color="#002478" class="select-service-btn" @click="saveBusinessHours()">
            <p>Save</p>
          </v-btn>
        </div>
      </v-card>
    </div>

    <!-- View Business Hours Perticular Day  -->
    <div class="side-bar-container business-day-working-hour" v-if="isEditBussinessForDay">
      <v-card style="height:100vh">
        <div class="sidebar-header">
          <p />
          <p class="card-title-text">
            Edit . {{ editType === 0 ? "Business Hours" : currentStaff.name }} .
            {{ moment(workingHourForDay.date).format("D MMM, YYYY") }}
          </p>
          <v-icon icon="mdi-close" size="24" color="#566A7F" @click="() => {
            isEditBussinessForDay = false;
            errors = {};
          }" />
        </div>
        <div class="sidebar-card-main business-day-working-hour-card-main" style="height:100%">
          <v-radio-group class="radio" v-model.number="workingHourForDay.is_recurring">
            <div class="d-flex mb-6">
              <v-radio :value="1" class="me-4" />
              <div>
                <h3>Repeating Shifts</h3>
                <p>
                  All {{ workingHourForDay.day }} beginning with
                  {{ moment(workingHourForDay?.date).format("D MMM, YYYY") }}
                </p>
              </div>
            </div>
            <div class="d-flex">
              <v-radio :value="0" class="me-4" />
              <div>
                <h3>This day only</h3>
                <p>
                  Only
                  {{ moment(workingHourForDay?.date).format("D MMM, YYYY") }}
                </p>
              </div>
            </div>
          </v-radio-group>
          <v-table class="business-table">
            <tbody>
              <div class="table-body-row">
                <tr>
                  <td>
                    <v-checkbox class="no-wrap" :label="workingHourForDay.day.toUpperCase()"
                      v-model="workingHourForDay.open" :true-value="1" :false-value="0"
                      @click="workingHourForDay.breaks = []" />
                  </td>
                  <td>
                    <v-select class="select-input" density="comfortable" label="" color="#002478" :items="timeDuration"
                      variant="outlined" :disabled="!workingHourForDay.open" v-model="workingHourForDay.start_time" />
                  </td>
                  <td>
                    <v-select class="select-input" density="comfortable" label="" color="#002478" :items="timeDuration"
                      variant="outlined" :disabled="!workingHourForDay.open" v-model="workingHourForDay.end_time" />
                  </td>
                </tr>
                <tr v-for="(break_time, indexBreak) in workingHourForDay.breaks" :key="indexBreak">
                  <td>Break</td>
                  <td>
                    <v-select class="select-input active" density="comfortable" label="" color="#002478"
                      :items="timeDuration" variant="outlined" v-model="break_time.break_start" />
                  </td>
                  <td>
                    <v-select class="select-input" density="comfortable" label="" color="#002478" :items="timeDuration"
                      variant="outlined" v-model="break_time.break_end" />
                  </td>
                  <td class="select-hour">
                    {{ durationConvert(0, 1, break_time.break_start, break_time.break_end) }} H
                  </td>
                  <td>
                    <v-icon @click="deleteBreak(index, indexBreak, 1)" icon="mdi-delete" color="#FC5A5A" size="22" />
                  </td>
                </tr>
                <h3 style="color: red; font-weight: bold">
                </h3>
              </div>
            </tbody>
          </v-table>
        </div>
        {{ errors?.[workingHourForDay.day]?.message }}
        <div class="select-service-btn-container saveBusinessHoursForDate-btn">
          <v-btn color="#002478" class="select-service-btn" @click="saveBusinessHoursForDate()">
            <p>Save</p>
          </v-btn>
        </div>
      </v-card>
    </div>
  </div>
</template>

<script setup>
import LocationModal from "@/components/reusable/location-modal.vue";
import moment from "moment";
import { isMobileFun } from "@/utils/isMobile";

const { $toast } = useNuxtApp();
const isMobile = isMobileFun();
const router = useRouter();
const { businessHourShift, updateBusinessWorkingHour, updateDayHour } = useBusinessWorkingHour();
const { getStaffByLocationId } = useStaff();
const { updateWorkingHours, updateDayHourForStaff } = useWorkingHours();

const currentLocation = ref(1);
const currentDate = ref(new Date());
const currentWeekStart = ref(moment(currentDate.value).startOf("isoWeek"));
const currentWeekEnd = ref(moment(currentDate.value).endOf("isoWeek"));
const currentWeekCols = ref([]);
const timeDuration = ref([]);
const errors = ref({});

//Business Hour Variables
const businessHours = ref([]);
const isEditBussinessHours = ref(false);
const editBusinessShift = ref([]);

const isEditBussinessForDay = ref(false);
const workingHourForDay = ref([]);

//Employee Shift
const staffList = ref([]);
const currentStaff = ref(null);
const editType = ref(-1);

// General Functions .
const handleNxtWeek = () => {
  currentWeekStart.value = moment(currentWeekStart.value).add(1, "weeks").toDate();
  currentDate.value = moment(currentDate.value).add(1, "weeks").toDate();
  currentWeekEnd.value = moment(currentWeekEnd.value).add(1, "weeks").toDate();
  updateWeekDuration();
};

const handlePrevDate = () => {
  currentWeekStart.value = moment(currentWeekStart.value).subtract(1, "weeks").toDate();
  currentDate.value = moment(currentDate.value).subtract(1, "weeks").toDate();
  currentWeekEnd.value = moment(currentWeekEnd.value)
    .subtract(1, "weeks")
    .toDate();
  updateWeekDuration();
};

const handleCurrentDate = () => {
  currentDate.value = ref(new Date());
  currentWeekStart.value = moment(currentDate.value)
    .startOf("isoWeek")
    .toDate();
  currentWeekEnd.value = moment(currentDate.value).endOf("isoWeek").toDate();
  updateWeekDuration();
};

const handleTimeSlots = () => {
  let startTime = moment("00:00", "HH:mm");
  let endTime = moment("23:45", "HH:mm");

  if (endTime.isBefore(startTime)) {
    endTime.add(1, "day");
  }
  timeDuration.value = [];
  while (startTime <= endTime) {
    timeDuration.value.push(new moment(startTime).format("hh:mm A"));
    startTime.add(15, "minutes");
  }
};

const getSelectedLoctionEmit = (data) => {
  currentLocation.value = data;
  updateWeekDuration();
};

// Get Business Hours Func
const getBusinessHours = async () => {
  const { data } = await businessHourShift({
    location_id: currentLocation.value,
    start_date: moment(currentWeekStart.value).format("YYYY/MM/DD"),
    end_date: moment(currentWeekEnd.value).format("YYYY/MM/DD"),
  });
  businessHours.value = data;
};

const updateWeekDuration = () => {
  currentWeekCols.value = [];
  for (
    let i = moment(currentDate.value).startOf("isoWeek");
    i.isSameOrBefore(currentWeekEnd.value);
    i.add(1, "days")
  ) {
    currentWeekCols.value.push({
      date: i.format("ddd DD MMM"),
      day: i.format("dddd"),
      dateFormat: i.format("YYYY-MM-DD"),
      dayNumber: i.day(),
    });
  }
  getBusinessHours();
  staffByLocation();
};

//DurationCalculator
const durationConvert = (time, type, startTime, endTime) => {
  if (type === 0) {
    return parseInt(time / 60) + "." + (time % 60);
  } else {
    let start = moment(startTime, "hh:mm a");
    let end = moment(endTime, "hh:mm a");
    return moment.duration(end.diff(start)).asHours();
  }
};

const deleteBreak = (index, breakIndex, type) => {
  if (type === 0) {
    editBusinessShift.value[index].breaks.splice(breakIndex, 1);
  } else {
    workingHourForDay.value.breaks.splice(breakIndex, 1);
  }
};

const calculateDuration = (hours, type) => {
  const start = moment(hours.start_time, "hh:mm a");
  const end = moment(hours.end_time, "hh:mm a");
  let duration = moment.duration(end.diff(start)).asMinutes();
  if (type === 1) {
    hours.breaks.forEach((e) => {
      const breakStart = moment(e.break_start, "hh:mm a");
      const breakEnd = moment(e.break_end, "hh:mm a");
      duration =
        duration - moment.duration(breakEnd.diff(breakStart)).asMinutes();
    });
  }
  return duration;
};

//Enable Business Hour Shift
const enableBusinessShift = (type, id) => {
  isEditBussinessHours.value = true;
  editBusinessShift.value = [];
  if (type === 0) {
    editType.value = 0;
    businessHours.value.forEach((e) => {
      let breaks = [];
      if (e.break1_start !== "0" && e.break1_end != "0") {
        breaks.push({
          break_start: e.break1_start,
          break_end: e.break1_end,
        });
      }
      if (e.break2_start !== "0" && e.break2_end != "0") {
        breaks.push({
          break_start: e.break2_start,
          break_end: e.break2_end,
        });
      }
      if (parseInt(e.open) === 0) {
        breaks = [];
      }
      editBusinessShift.value.push({
        open: parseInt(e.open),
        day: e.day,
        day_no: parseInt(e.day_no),
        start_time: e.start_time,
        end_time: e.end_time,
        duration: e.duration,
        breaks: breaks,
      });
    });
  } else {
    editType.value = 1;
    currentStaff.value = staffList.value.filter((e) => e.id === id)[0];
    currentStaff.value.working_hour.forEach((e) => {
      let breaks = [];
      if (e.break1_start !== "0" && e.break1_end != "0") {
        breaks.push({
          break_start: e.break1_start,
          break_end: e.break1_end,
        });
      }
      if (e.break2_start !== "0" && e.break2_end != "0") {
        breaks.push({
          break_start: e.break2_start,
          break_end: e.break2_end,
        });
      }
      if (parseInt(e.open) === 0) {
        breaks = [];
      }
      editBusinessShift.value.push({
        open: parseInt(e.open),
        day: e.day,
        day_no: parseInt(e.day_no),
        start_time: e.start_time,
        end_time: e.end_time,
        duration: e.duration,
        breaks: breaks,
      });
    });
  }
};

const saveBusinessHours = async () => {
  errors.value = {};
  let tempBusinessShift = [];
  editBusinessShift.value.forEach((e) => {
    let duration = calculateDuration(e, 1);
    const isSameOrAfter = moment(e.start_time, "hh:mm A").isSameOrAfter(
      moment(e.end_time, "hh:mm A")
    );
    if (isSameOrAfter) {
      errors.value[e.day] = {
        message: "start time must be before end time",
      };
    }
    tempBusinessShift.push({
      open: parseInt(e.open),
      day: e.day,
      day_no: parseInt(e.day_no),
      start_time: e.start_time,
      end_time: e.end_time,
      break1_start: e.breaks.length > 0 ? e.breaks[0].break_start : "0",
      break1_end: e.breaks.length > 0 ? e.breaks[0].break_end : "0",
      break2_start: e.breaks.length > 1 ? e.breaks[1].break_start : "0",
      break2_end: e.breaks.length > 1 ? e.breaks[1].break_end : "0",
      duration: duration,
    });
  });
  if (Object.keys(errors.value).length) return;
  if (editType.value === 0) {
    const data = await updateBusinessWorkingHour({
      location_id: currentLocation.value,
      start_date: moment(currentWeekStart.value).format("YYYY/MM/DD"),
      end_date: moment(currentWeekEnd.value).format("YYYY/MM/DD"),
      working_hours: tempBusinessShift,
    });
    $toast.success(data?.message);
    getBusinessHours();
  } else {
    const data = await updateWorkingHours({
      staff_id: currentStaff.value.id,
      start_date: moment(currentWeekStart.value).format("YYYY/MM/DD"),
      end_date: moment(currentWeekEnd.value).format("YYYY/MM/DD"),
      working_hours: tempBusinessShift,
    });
    $toast.success(data?.message);
    staffByLocation();
  }
  isEditBussinessHours.value = false;
};

const enableDayEdit = (id, index, type, currentStaffId) => {
  isEditBussinessForDay.value = true;
  let e = null;
  if (type === 0) {
    e = businessHours.value.filter((f) => f.id === id)[0];
    editType.value = 0;
  } else {
    currentStaff.value = staffList.value.filter(
      (e) => e.id === currentStaffId
    )[0];
    e = currentStaff.value.working_hour.filter((f) => f.id === id)[0];
    editType.value = 1;
  }
  let breaks = [];
  if (e.break1_start !== "0" && e.break1_end != "0") {
    breaks.push({
      break_start: e.break1_start,
      break_end: e.break1_end,
    });
  }
  if (e.break2_start !== "0" && e.break2_end != "0") {
    breaks.push({
      break_start: e.break2_start,
      break_end: e.break2_end,
    });
  }
  if (parseInt(e.open) === 0) {
    breaks = [];
  }
  workingHourForDay.value = {
    location_id: currentLocation.value,
    open: parseInt(e.open),
    is_recurring:
      parseInt(e.is_recurring) !== -1 ? parseInt(e.is_recurring) : 0,
    date: currentWeekCols.value[index].dateFormat,
    day: e.day,
    day_no: parseInt(e.day_no),
    start_time: e.start_time,
    end_time: e.end_time,
    duration: e.duration,
    breaks: breaks,
  };
};

const saveBusinessHoursForDate = async () => {
  errors.value = {};
  let duration = calculateDuration(workingHourForDay.value, 1);
  const isSameOrAfter = moment(
    workingHourForDay.value.start_time,
    "hh:mm A"
  ).isSameOrAfter(moment(workingHourForDay.value.end_time, "hh:mm A"));

  if (isSameOrAfter) {
    errors.value[workingHourForDay.value.day] = {
      message: "start time must be before end time",
    };
    return;
  }

  const tempBusinessShift = {
    is_recurring:
      parseInt(workingHourForDay.value.is_recurring) !== -1
        ? parseInt(workingHourForDay.value.is_recurring)
        : 0,
    date: workingHourForDay.value.date,
    open: parseInt(workingHourForDay.value.open),
    day: workingHourForDay.value.day,
    day_no: parseInt(workingHourForDay.value.day_no),
    start_time: workingHourForDay.value.start_time,
    end_time: workingHourForDay.value.end_time,
    break1_start:
      workingHourForDay.value.breaks.length > 0
        ? workingHourForDay.value.breaks[0].break_start
        : "0",
    break1_end:
      workingHourForDay.value.breaks.length > 0
        ? workingHourForDay.value.breaks[0].break_end
        : "0",
    break2_start:
      workingHourForDay.value.breaks.length > 1
        ? workingHourForDay.value.breaks[1].break_start
        : "0",
    break2_end:
      workingHourForDay.value.breaks.length > 1
        ? workingHourForDay.value.breaks[1].break_end
        : "0",
    duration: duration,
  };
  if (editType.value === 0) {
    tempBusinessShift["location_id"] = currentLocation.value;
    const data = await updateDayHour(tempBusinessShift);
    $toast.success(data?.message);
    getBusinessHours();
  } else {
    tempBusinessShift["staff_id"] = currentStaff.value.id;
    const data = await updateDayHourForStaff(tempBusinessShift);
    $toast.success(data?.message);
    staffByLocation();
  }
  isEditBussinessForDay.value = false;
};

//Staff by Location Id
const staffByLocation = async () => {
  const { data } = await getStaffByLocationId({
    location_id: currentLocation.value,
    start_date: moment(currentWeekStart.value).format("YYYY/MM/DD"),
    end_date: moment(currentWeekEnd.value).format("YYYY/MM/DD"),
  });
  staffList.value = data;
};

onBeforeMount(async () => {
  currentLocation.value = 1;
  handleTimeSlots();
  updateWeekDuration();
});
</script>

<style scoped src="./working-hour.css" />
<style scoped>
.business-table tr {
  border: none;
}

.table-body-row td {
  flex: 1
}

.table-body-row tr {
  display: flex;
  align-items: center;
}

:deep(.v-table__wrapper) {
  height: 100vh;
}
</style>