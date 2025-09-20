<template>
  <v-form class="main" @submit.prevent="onSubmitHandler">
    <Header fromPage="Setting" title="Business Setting" subtitle="Business Hour" btnContained="Save"
      toPage="/setting/business-setting" btnContainedType="sumbit" />
    <MobileHeader title="Business Hour" toPage="/setting/business-setting" />
    <div class="card-container">
      <v-form class="card-main" ref="myForm">
        <v-card class="business-card">
          <v-table class="business-table">
            <thead>
              <tr>
                <th class="text-left">Working Day</th>
                <th class="text-left">Start Time</th>
                <th class="text-left">End Time</th>
                <th class="text-center">Hours</th>
                <th class="text-left"></th>
              </tr>
            </thead>
            <tbody v-for="(
                workingHour, indexHour
              ) in workingHoursComStore.workingHoursInfo" :key="indexHour">
              <tr>
                <td>
                  <v-checkbox :label="workingHour.day" v-model="workingHour.open"
                    @click="workingHour.break_times = []"></v-checkbox>
                </td>
                <td>
                  <v-select class="select-input" density="comfortable" label="" color="#002478"
                    :items="workingHoursComStore.timesItems" variant="outlined" :disabled="!workingHour.open"
                    v-model="workingHour.start_time"></v-select>
                  <span v-if="
                    workingHoursComStore.errors[workingHour.day]?.id === 1
                  ">{{
                      workingHoursComStore.errors[workingHour.day]?.massage
                    }}</span>
                </td>
                <td>
                  <v-select class="select-input" density="comfortable" label="" color="#002478"
                    :items="workingHoursComStore.timesItems" variant="outlined" :disabled="!workingHour.open"
                    v-model="workingHour.end_time"></v-select>
                </td>
                <td>
                  {{
                    calculateHours(workingHour.start_time, workingHour.end_time)
                  }}
                  Hours
                </td>
                <td>
                  <v-btn class="btn-border" @click="workingHoursComStore.addBreakRow(indexHour)"
                    :disabled="!workingHour.open">
                    <span class="btn-border-text"> Add Break </span></v-btn>
                </td>
              </tr>
              <tr v-for="(break_time, indexBreak) in workingHour.break_times" :key="indexBreak">
                <td class="text-left">Break</td>
                <td>
                  <v-select class="select-input" density="comfortable" label="" color="#002478"
                    :items="workingHoursComStore.timesItems" variant="outlined"
                    v-model="break_time.break_start"></v-select>
                  <span v-if="
                    (workingHoursComStore.errors[workingHour.day]?.id === 2) &
                    (indexBreak === 0)
                  ">{{
                      workingHoursComStore.errors[workingHour.day]?.massage
                    }}</span>
                  <span v-if="
                    (workingHoursComStore.errors[workingHour.day]?.id === 5) &
                    (indexBreak === 1)
                  ">{{
                      workingHoursComStore.errors[workingHour.day]?.massage
                    }}</span>
                  <span v-if="
                    (workingHoursComStore.errors[workingHour.day]?.id === 4) &
                    (indexBreak === 0)
                  ">{{
                      workingHoursComStore.errors[workingHour.day]?.massage
                    }}</span>
                  <span v-if="
                    (workingHoursComStore.errors[workingHour.day]?.id === 7) &
                    (indexBreak === 1)
                  ">{{
                      workingHoursComStore.errors[workingHour.day]?.massage
                    }}</span>
                </td>
                <td>
                  <v-select class="select-input" density="comfortable" label="" color="#002478"
                    :items="workingHoursComStore.timesItems" variant="outlined"
                    v-model="break_time.break_end"></v-select>
                  <span v-if="
                    (workingHoursComStore.errors[workingHour.day]?.id === 3) &
                    (indexBreak === 0)
                  ">{{
                      workingHoursComStore.errors[workingHour.day]?.massage
                    }}</span>
                  <span v-if="
                    (workingHoursComStore.errors[workingHour.day]?.id === 6) &
                    (indexBreak === 1)
                  ">{{
                      workingHoursComStore.errors[workingHour.day]?.massage
                    }}</span>
                </td>
                <td>
                  {{
                    calculateHours(break_time.break_start, break_time.break_end)
                  }}
                  Hours
                </td>
                <td>
                  <v-icon icon="mdi-delete" color="#FC5A5A" size="22"
                    @click="workingHoursComStore.deleteBreakRow(indexHour, indexBreak)"></v-icon>
                </td>
              </tr>
            </tbody>
          </v-table>
          <div class="switch-container">
            <v-switch label="Update team working hours" inset></v-switch>
            <p>
              Override the location’s team members working hours (starting from
              tomorrow) with the new working hours you set here.
            </p>
          </div>
        </v-card>
      </v-form>
    </div>
  </v-form>
</template>

<script setup>
import Header from "@/components/reusable/header.vue";
import MobileHeader from "@/components/reusable/mobile-header.vue";
import { calculateHours } from "@/utils/convertTo24HourFormat";
import { convertToScheduleByData } from "@/utils/convertToSchedule";
import { useWorkingHoursComStore } from "@/store/workingHoursCom";

const workingHoursComStore = useWorkingHoursComStore();
const { getBusinessWorkingHour } = useBusiness();
const { $toast } = useNuxtApp();
const { updateBusinessWorkingHour } = useBusinessWorkingHour();

const onSubmitHandler = async () => {
  workingHoursComStore.validateWorkingHours();
  try {
    if (!Object.keys(workingHoursComStore.errors).length) {
      const data = await updateBusinessWorkingHour({
        working_hours: workingHoursComStore.output_data,
      });
      $toast.success(data?.message);
    }
  } catch (error) {
    $toast.error("Something went wrong!");
  }
};

onBeforeMount(async () => {
  const { data: data1 } = await getBusinessWorkingHour();
  workingHoursComStore.workingHoursInfo = convertToScheduleByData(data1);
});
</script>

<style scoped src="./business-hour.css" />