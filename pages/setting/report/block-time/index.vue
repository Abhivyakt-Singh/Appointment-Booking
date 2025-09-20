<template>
  <div>
    <ReportGenerator style="width: 70%;" title="Block Time" description="Shows the clocked-in hours for staff members."
      endpoint="block_by_staff" :showLocation="true" :showTimePeriod="true" :showStaffSelect="true"
      :headers="['Staff', '# Block Time', 'Location', 'Total Duration']"
      :fields="['staff_name', 'blockTimes', 'location', 'duration']" @reportGenerated="handleReportGenerated" />

    <div v-if="generatedReport" class="generated-report">
      <StaffOverview :location="generatedReport.location" :timePeriod="generatedReport.timePeriod"
        :staff="generatedReport.overview" :pageTitle="`Block Time By Staff`" :dynamicHeaders="TipsHeader" />
    </div>
  </div>
</template>

<script setup>
import ReportGenerator from '../../../../components/report/ReportGenerator';
import StaffOverview from '../../../../components/report/StaffOverview';
import StaffDetail from '../../../../components/report/StaffDetail';

useHead({ title: "Settings/Report" });

const generatedReport = ref(null);
const TipsHeader = ref([
  { key: "staff_name", title: "Staff", align: "right", sortable: true, class: "font-weight-bold" },
  { key: "blockTimes", title: "# Block Time", align: "left", sortable: true, class: "font-weight-bold" },
  { key: "location", title: "Location", align: "left", sortable: true, class: "font-weight-bold" },
  { key: "duration", title: "Duration", align: "left", sortable: true, class: "font-weight-bold" },
]);

const handleReportGenerated = (data, location, timePeriod) => {
  generatedReport.value = {
    ...data,
    location,
    timePeriod,
  };
};
</script>

<style scoped>
.generated-report {
  display: flex;
  flex-direction: column;
  gap: 7rem;
}
</style>