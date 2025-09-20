<template>
  <div class="overview-generate">
    <div class="table-header">
      <div class="italic-text">Name:</div>
      Overview
    </div>
    <div v-if="location" class="table-header">
      <div class="italic-text">Location{{ location.length > 1 ? '(s)' : '' }}:</div>
      {{ location }}
    </div>
    <div v-if="timePeriod" class="table-header">
      <div class="italic-text">Period:</div>
      {{ timePeriod }}
    </div>
    <v-card flat>
      <v-card-title class="d-flex align-center pe-2">
        <v-spacer />
        <v-text-field v-model="search" density="compact" label="Search" prepend-inner-icon="mdi-magnify"
          variant="solo-filled" flat hide-details single-line />
      </v-card-title>
      <v-divider />
      <v-data-table v-model:search="search" :items="formattedStaff" :headers="dynamicHeaders" class="custom-table-ui">
      </v-data-table>
    </v-card>
  </div>
</template>

<script setup>
import moment from 'moment';
import { VDataTable } from 'vuetify/labs/VDataTable';

const props = defineProps({
  location: String,
  timePeriod: String,
  staff: Array,
  currency: String,
  pageTitle: String,
  dynamicHeaders: Array,
  processApiData: Array,
});

const search = ref('');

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

// Function to add currency and format duration to specified keys in an array of objects
const addCurrencyAndDurationToKeys = (data, keys, currency) => {
  return data.map(item => {
    const newItem = { ...item };
    keys.forEach(key => {
      if (key === 'duration') {
        newItem[key] = formatDuration(newItem[key]);
      } else if (key === 'date') {
        // Format date using Moment.js
        newItem[key] = moment(newItem[key]).format('MMM DD YY');
      } else {
        newItem[key] = formatCurrency(newItem[key], currency);
      }
    });
    return newItem;
  });
};

// Computed property to format staff data including duration
const formattedStaff = computed(() => {

  if (props?.processApiData) {
    return props.processApiData;
  }

  return addCurrencyAndDurationToKeys(props.staff, ['service_amount', 'serviceAmount', 'product_amount', 'productAmount', 'service_tips', 'product_tips', 'totalSales', 'net_total', 'gross_total', 'totalTips', 'total_sale', 'tip', 'taxes', 'duration', 'date'], props.currency);
});
</script>

<style scoped>
.table-header {
  font-size: 1.3rem;
  display: flex;
  gap: 10px;
  text-transform: capitalize;
}

.font-weight-bold {
  font-weight: 600 !important;
}

.italic-text {
  font-style: italic;
  min-width: 7rem;
  text-transform: none;
}

:deep(.v-table__wrapper) {
  height: auto !important;
  overflow: auto !important;
}

:deep(.v-data-table-header__content) {
  font-size: 1.3rem;
  font-weight: 500;
}

:deep(.v-data-table__td) {
  font-size: 1.5rem;
}

:deep(.v-data-table-header__content) {
  font-size: var(--font-size-medium);
  font-weight: var(--font-weight-bold);
  color: var(--primary-color);
}

.overview-generate {
  margin-top: 4rem;
  padding-top: 4rem;
  border-top: 2px solid #f1f3f2;
}

.custom-table-ui th {
  font-weight: bold !important;
  font-size: 18px !important;
}
</style>