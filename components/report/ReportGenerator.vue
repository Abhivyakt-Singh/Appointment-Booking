<template>
  <div v-if="inputLoading" class="loader-container">
    <v-progress-circular color="#002478" indeterminate />
  </div>
  <div v-else class="reportGen">
    <div class="card-title-text title none">{{ title }}</div>
    <p class="font-color mt-4 font-medium">{{ description }}</p>
    <div class="payroll-edit w-50 mt-8">
      <LocationSelect v-if="showLocation" :locationNames="locationNames" v-model="selectedLocationNames"
        @locationSelected="handleLocationSelected" />

      <TimePeriodSelect v-if="showTimePeriod" :timePeriodOptions="timePeriodOptions" v-model="selectedTimePeriod"
        @timePeriodChanged="handleTimePeriodChanged" />

      <CustomDatePicker v-if="showTimePeriod && selectedTimePeriod === 'Custom Time Period'"
        :startValue="customTimePeriodStart" :endValue="customTimePeriodEnd"
        @update:startValue="customTimePeriodStart = $event" @update:endValue="customTimePeriodEnd = $event" />

      <StaffSelect v-if="showStaffSelect" :staffOptions="staffOptions" :locationNames="selectedLocationNames"
        v-model="selectedStaff" @staffSelected="handleStaffSelected" />

      <v-select v-if="showGroupBy" ref="groupSelect" label="Group By" :items="groupOption" variant="outlined"
        class="mb-4" v-model="groupBy">
        <template v-slot:item="{ item }">
          <v-list-item :title="item.title" @click="handleGroupedClick(item.value)" class="custom-list-item">
          </v-list-item>
        </template>
      </v-select>

      <v-select v-if="showSortBy" ref="sortSelect" label="Sort By" :items="sortOption" variant="outlined" class="mb-4"
        v-model="sortBy">
        <template v-slot:item="{ item }">
          <v-list-item :title="item.title" @click="handleSortClick(item.value)" class="custom-list-item">
          </v-list-item>
        </template>
      </v-select>

      <v-select v-if="showFilterBrand" label="Filter Brand" :items="['All', 'Oribe']" variant="outlined" class="mb-4"
        v-model="filterBrand" />

      <div class="switch-container" v-if="showIncludes" style="margin-bottom: 16px;">
        <v-switch hide-details inset v-model="includeDetails" color="#47c43c" class="custom-switch">
          <template v-slot:label>
            <p class="input__label">{{ includeContent }}</p>
          </template>
        </v-switch>
      </div>

      <v-btn :loading="isLoading" :disabled="isLoading" color="#002478" class="solid-btn mt-4"
        style="color: #fff;margin-right: 2rem" @click="handleGenerateReport">
        Generate
      </v-btn>
      <v-btn v-if="reportGenerated" color="#002478" class="solid-btn mt-4" style="color: #fff;margin-right: 2rem;"
        @click="downloadPDF">
        Download PDF
      </v-btn>
    </div>
  </div>
</template>

<script setup>
import LocationSelect from './LocationSelect';
import TimePeriodSelect from './TimePeriodSelect';
import CustomDatePicker from './CustomDatePicker';
import StaffSelect from './StaffSelect';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import moment from 'moment';
import { useTimePeriodOptions } from '../../composables/useTimePeriod';
import { useLocationsAndStaff } from '../../composables/useLocationsAndStaff';

const props = defineProps({
  title: { type: String, required: true },
  description: { type: String, required: true, },
  endpoint: { type: String, required: true, },
  headers: { type: Array, required: true, },
  fields: { type: Array, required: true, },
  showTimePeriod: { type: Boolean, default: false, },
  showLocation: { type: Boolean, default: false, },
  showStaffSelect: { type: Boolean, default: false, },
  showGroupBy: { type: Boolean, default: false, },
  showSortBy: { type: Boolean, default: false, },
  showOnlyIncludes: { type: Boolean, default: false, },
  showIncludes: { type: Boolean, default: false },
  includeContent: { type: String, default: 'Include details for each day' },
  groupOption: { type: Array, default: ['Category', 'Brand'] },
  sortOption: { type: Array, default: ['Day', 'Staff'] },
  showFilterBrand: { type: Boolean, default: false },
  currency: { type: String, default: '$' },
  getPDF: { type: Function, default: () => false }
});

const emit = defineEmits(['reportGenerated']);

const { salesByStaff } = useReport();
const { timePeriodOptions, selectedTimePeriod, customTimePeriodStart, customTimePeriodEnd } = useTimePeriodOptions();
const { locations, staffOptions, fetchStaffByLocations, matchStaffNamesWithIds } = useLocationsAndStaff();

const includeDetails = ref(false);
const groupSelect = ref(null);
const sortSelect = ref(null);

const selectedLocationNames = ref([]);
const selectedStaff = ref([]);
const isLoading = ref(false);
const reportData = ref(null); // Reactive variable to store report data
const reportGenerated = ref(false); // Flag to check if the report is generated
const totalSales = ref(0); // Total sales amount
const totalTips = ref(0); // Total tips amount
const groupBy = ref('')
const sortBy = ref('');
const inputLoading = ref(false);

const locationNames = computed(() => locations.value.filter(location => location.status === 1).map(location => location.name));

const formatTimePeriod = (start, end) => {
  const startDate = moment(start);
  const endDate = moment(end);

  if (startDate.isSame(endDate, 'day')) {
    return startDate.format('MMMM D, YYYY');
  } else if (startDate.isSame(endDate, 'year')) {
    return `${startDate.format('MMMM D')} - ${endDate.format('MMMM D, YYYY')}`;
  } else {
    return `${startDate.format('MMMM D, YYYY')} - ${endDate.format('MMMM D, YYYY')}`;
  }
};

const getGroupByValue = (groupBy) => {
  switch (groupBy) {
    case 'day':
      return 1;
    case 'week':
      return 2;
    case 'month':
      return 3;
    case 'Category':
      return 1;
    case 'Brand':
      return 2;
    case 'All Customers':
      return 0;
    case 'Customers with 1 sale':
      return 1;
    case 'Customers with multiple sales':
      return 2;
    default:
      return ''; // Handle default case or invalid values if needed
  }
};

watch(selectedLocationNames, async newLocationNames => {
  if (newLocationNames && newLocationNames.length > 0) {
    const newLocationIds = locations.value.filter(location => newLocationNames.includes(location.name)).map(location => location.id);
    await fetchStaffByLocations(newLocationIds);
    // selectedStaff.value = [];
  } else {
    staffOptions.value = [];
    selectedStaff.value = [];
  }
});

watch(locations, async (newLocations) => {
  if (newLocations.length > 0) {
    // Set default location names (all locations in this case)
    const allLocations = newLocations.filter(location => location.status === 1).map(location => location.name);
    selectedLocationNames.value = allLocations;

    // Fetch staff members for all locations
    const allLocationIds = newLocations.filter(location => location.status === 1).map(location => location.id);
    await fetchStaffByLocations(allLocationIds);
  }
}, { immediate: true });

// On component mount, fetch locations and set default selected values
// onMounted(async () => {
  // inputLoading.value = true;
  // await fetchLocations();

  // Set default location names (all locations in this case)
  // const allLocations = locations.value.filter(location => location.status === 1).map(location => location.name);
  // selectedLocationNames.value = allLocations;

  // Fetch staff members for all locations
  // const allLocationIds = locations.value.filter(location => location.status === 1).map(location => location.id);
  // await fetchStaffByLocations(allLocationIds);

  // Select all staff members by default
  // selectedStaff.value = staffOptions.value.map(staff => staff.name);
  // inputLoading.value = false;
// });

// Handle staff selection change
const handleStaffSelected = async (selectedStaffNames) => {
  const selectedLocationIds = selectedLocationNames.value.map(locationName => locations.value.find(loc => loc.name === locationName).id);
  selectedStaff.value = selectedStaffNames;
  await matchStaffNamesWithIds(selectedStaffNames, selectedLocationIds);
};

const handleGenerateReport = async () => {
  if ((!selectedLocationNames.value.length && props.showLocation) || (!customTimePeriodStart.value && props.showTimePeriod) || (!customTimePeriodEnd.value && props.showTimePeriod) || (!selectedStaff.value.length && props.showStaffSelect)) {
    alert('Please fill all the fields');
    return;
  }

  isLoading.value = true;

  const selectedLocationIds = selectedLocationNames.value.map(locationName => locations.value.find(loc => loc.name === locationName).id);
  const selectedStaffIds = await matchStaffNamesWithIds(selectedStaff.value, selectedLocationIds);

  const payload = {
    location: selectedLocationIds,
    startDate: moment(customTimePeriodStart.value).format('YYYY-MM-DD'),
    endDate: moment(customTimePeriodEnd.value).format('YYYY-MM-DD'),
    ...(props.showStaffSelect ? { staff: selectedStaffIds } : {}),
    ...(props.showGroupBy ? { groupedBy: getGroupByValue(groupBy.value) } : {}),
    ...(props.showIncludes ? { showEachDay: includeDetails.value ? 1 : 0 } : {}),
    ...(props.showSortBy ? { reportType: getGroupByValue(sortBy.value) } : {}),
  };

  try {
    const data = await salesByStaff(props.endpoint, payload);
    console.log(data);
    reportData.value = data; // Store the generated report data
    reportGenerated.value = true; // Set flag to true indicating report generation

    if (data.overview && data.overview.length > 0) {
      totalSales.value = data.overview.reduce((sum, staff) => {
        if ('serviceAmount' in staff && 'productAmount' in staff) {
          return sum + staff.serviceAmount + staff.productAmount;
        }
        return sum;
      }, 0);
      totalTips.value = data.overview.reduce((sum, staff) => {
        if ('service_tips' in staff && 'product_tips' in staff) {
          return sum + staff.service_tips + staff.product_tips;
        }
        return sum;
      }, 0);
    }

    const location = selectedLocationNames.value.join(', ');
    const timePeriod = formatTimePeriod(customTimePeriodStart.value, customTimePeriodEnd.value);
    emit('reportGenerated', data, location, timePeriod);
  } catch (error) {
    console.error('Error generating report:', error);
  } finally {
    isLoading.value = false;
  }
};

// Function to format currency for a single value
const formatCurrency = (value, currency) => {
  if (currency) {
    return `${currency} ${new Intl.NumberFormat().format(value)}`;
  } else {
    return value;
  }
};

// Function to format duration from minutes to hours and minutes
const formatDuration = (value) => {
  const hours = Math.floor(value / 60);
  const minutes = value % 60;
  if (hours > 0 && minutes > 0) {
    return `${hours} hour ${minutes} min${minutes > 1 ? 's' : ''}`;
  } else if (hours > 0) {
    return `${hours} hour${hours > 1 ? 's' : ''}`;
  } else {
    return `${minutes} min${minutes > 1 ? 's' : ''}`;
  }
};

const downloadPDF = () => {
  if (!reportData.value) {
    alert('No report generated yet!');
    return;
  }

  const doc = new jsPDF();

  // Add header section
  const location = selectedLocationNames.value.join(', ');
  const timePeriod = formatTimePeriod(customTimePeriodStart.value, customTimePeriodEnd.value);

  doc.text('Name: Overview', 10, 10);
  doc.text(`Location(s): ${location}`, 10, 20);
  doc.text(`Period: ${timePeriod}`, 10, 30);

  // Main table for overview
  const headers = [...props.headers];
  const fields = [...props.fields];

  // If there is a custom method to get pdf body, then use it, else use default method.
  if (props.getPDF(doc, fields, reportData.value)) {
    doc.save('report.pdf');
    return;
  }

  const includeTotalSales = reportData.value.overview.some(staff => 'serviceAmount' in staff && 'productAmount' in staff);
  const includeTotalTips = reportData.value.overview.some(staff => 'service_tips' in staff && 'product_tips' in staff);

  if (includeTotalSales) {
    headers.push('Total Sales');
    fields.push('totalSales');
  }
  if (includeTotalTips) {
    headers.push('Total Tips');
    fields.push('totalTips');
  }

  const dynamicHeaders = headers.map(header => ({ title: header }));
  doc.autoTable({
    head: [dynamicHeaders.map(header => header.title)],
    body: reportData.value.overview.map(staff => {
      const row = fields.map(field => {
        if (field === 'totalSales') {
          return formatCurrency(staff['serviceAmount'] + staff['productAmount'], props.currency);
        }
        if (field === 'totalTips') {
          return formatCurrency(staff['service_tips'] + staff['product_tips'], props.currency);
        }
        if (field === 'duration') {
          return formatDuration(staff[field]);
        }
        if (field === 'date') {
          return moment(staff[field]).format('MMM DD YY');
        }
        if (['serviceAmount', 'productAmount', 'service_tips', 'product_tips', 'total_sale', 'service_amount', 'product_amount', 'net_total', 'taxes', 'tip', 'gross_total', 'amount'].includes(field)) {
          return formatCurrency(staff[field], props.currency);
        }
        return staff[field];
      });
      return row;
    }),
    startY: 40,
    theme: 'striped',
    styles: {
      cellPadding: 0.5,
      fontSize: 10,
    },
    margin: { top: 20 }
  });

  // Individual staff detail tables
  reportData.value.overview.forEach(staff => {
    const staffServices = reportData.value.staff_service?.filter(service => service.staff_id === staff.staff_id && service.service_qty > 0) || [];
    const staffProducts = reportData.value.staff_products?.filter(product => product.staff_id === staff.staff_id && product.product_qty > 0) || [];

    // Only add a new page if there are more than one service or product entries
    if (staffServices.length > 0 || staffProducts.length > 0) {
      doc.addPage();

      let startY = 10;

      // Add staff member name
      doc.text(`Name: ${staff.staff_name}`, 10, startY);
      doc.text(`Location(s): ${location}`, 10, 20);
      doc.text(`Period: ${timePeriod}`, 10, 30);

      // Add services table
      if (staffServices.length > 0) {
        doc.text('Services', 10, startY + 50);
        doc.autoTable({
          head: [['Service Category/Service', '# Service', 'Adjustments', 'Applied Packages', 'Applied Membership', 'Sales']],
          body: staffServices.map(service => [
            service.service_name || 'Service Name',
            service.service_qty || 0,
            service.product_adjustment || 0,
            service.applied_package || 0,
            service.applied_membership || 0,
            formatCurrency(service.service_qty * service.service_amount, props.currency)
          ]),
          startY: startY + 60,
          theme: 'striped',
          styles: {
            cellPadding: 0.5,
            fontSize: 10,
          },
          margin: { top: 20 }
        });
        startY = doc.previousAutoTable.finalY + 10;
      }

      // Add products table                       
      if (staffProducts.length > 0) {
        doc.text('Products', 10, startY + 10);
        doc.autoTable({
          head: [['Product Category/Product', '# Product', 'Adjustments', 'Sales']],
          body: staffProducts.map(product => [
            product.product_name || 'Product Name',
            product.product_qty,
            product.product_adjustment || 0,
            formatCurrency(product.product_qty * product.product_amount, props.currency)
          ]),
          startY: startY + 15,
          theme: 'striped',
          styles: {
            cellPadding: 0.5,
            fontSize: 10,
          },
          margin: { top: 20 }
        });
      }
    }
  });

  // Save the PDF
  doc.save('report.pdf');
};

const handleTimePeriodChanged = ({ start, end }) => {
  if (selectedTimePeriod.value === 'Custom Time Period') {
    const lastWeekStart = moment().subtract(1, 'week').startOf('week');
    const lastWeekEnd = moment().subtract(1, 'week').endOf('week');
    customTimePeriodStart.value = lastWeekStart.format('YYYY-MM-DD');
    customTimePeriodEnd.value = lastWeekEnd.format('YYYY-MM-DD');
  } else {
    customTimePeriodStart.value = start;
    customTimePeriodEnd.value = end;
  }
};

const handleGroupedClick = (value) => {
  groupBy.value = value;
  closeSelect()
}

const handleSortClick = (value) => {
  sortBy.value = value;
  closeSelect()
}

const closeSelect = () => {
  if (groupSelect.value) {
    groupSelect.value.blur();
  };
  if (sortSelect.value) {
    sortSelect.value.blur();
  }
}
</script>

<style scoped>
.loader-container {
  width: 100%;
  height: 100%;
  margin: 0 auto;
}

button {
  margin-top: 20px;
  padding: 10px 20px;
}

.payroll-edit {
  min-width: 36rem;
}

:deep(.v-select__selection) {
  font-size: 1.3rem;
  text-transform: capitalize;
}

:deep(.v-list-item-title) {
  font-size: 1.3rem;
  text-transform: capitalize;
}

:deep(.custom-check) {
  font-size: 14px !important;
}

:deep(.custom-switch .v-switch__thumb) {
  color: white !important;
}
</style>

<style scoped src="../../pages/client/client.css" />
<style scoped src="../../pages/setting/report/report.css" />