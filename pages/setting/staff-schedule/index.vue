<template>
    <div style="height:100%">
        <CalendarHeader v-if="!isMobile" customStyle="margin-bottom:0" />
        <template v-if="currentView === 'edit-hour'">
            <EditHoursSidebar @current-view="handleCurrentViewClick" />
        </template>
        <template v-if="currentView === 'edit-shift'">
            <EditStaffSidebar @current-view="handleCurrentViewClick" />
        </template>
        <div class="working-hour-container">
            <div class="horizontal-container">
                <div v-for="item in [0, 2, 3, 4, 5, 6, 7, 8]" class="time-card-" :class="item === 0 && 'sticky-pos'">
                    <h4>4:00PM</h4>
                </div>
            </div>
            <div class="vertical-scroll">
                <div v-for="item in [1, 2, 2, 2, 2, 2, 2]" class="horizontal-container">
                    <WorkingStaffCard @current-view="handleCurrentViewClick"
                        :textColor="item === 2 ? '#566A7F' : '#fff'" :bgColor="item === 2 ? '#fff' : '#002478'" />
                    <div class="time-card-container" v-for="item_ in [1, 2, 3, 4, 5, 6, 7]">
                        <WorkingTimeCard @current-view="handleCurrentViewClick"
                            :textColor="item === 1 ? '#fff' : '#566A7F'"
                            :bgColor="item === 2 ? '#C8FFC3' : '#002478'" />
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import CalendarHeader from "@/components/calendar-header";
import EditHoursSidebar from "@/components/staff-schedule/sidebar/edit-hours.vue";
import EditStaffSidebar from "@/components/staff-schedule/sidebar/edit-shift.vue";
import WorkingStaffCard from "./working-staff-card.vue";
import WorkingTimeCard from "./working-time-card.vue";
import { isMobileFun } from "@/utils/isMobile";

const isMobile = isMobileFun()
const currentView = ref('staff-schedule');

const handleCurrentViewClick = (params) => {
    currentView.value = params
}
</script>

<style scoped src="./style.css" />