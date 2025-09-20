<!-- Client Selection Sidebar Component -->
<!-- Displays a searchable list of clients with alphabetical grouping -->
<template>
    <div v-if="currentView === 'client-list'" class="side-bar-container client-sidebar appointment-sidebar">
        <v-card style="height:100vh">
            <!-- Sidebar Header -->
            <div class="sidebar-header">
                <!-- Back button to return to previous view -->
                <v-icon @click="handleCurrentViewClick(currentViewBack)" icon="mdi-keyboard-backspace" size="24" color="#566A7F" />
                <p class="card-title-text">Select Client</p>
                <p />
            </div>

            <div class="sidebar-card-content">
                <!-- Search input for filtering clients -->
                <div class="sidebar-search-container mb-4">
                    <input placeholder="Search by name, email or phone" type="search" v-model="searchTerm">
                    <v-icon icon="mdi-magnify" size="22" color="#566A7F" />
                </div>

                <div class="sidebar-card-main">
                    <!-- Add New Client button (shown if user has permission) -->
                    <h3 v-if="permission" @click="handleCurrentViewClick('add-new-client')" class="blue_font">
                        <v-icon size="30">mdi-plus-circle</v-icon> Add New Client
                    </h3>

                    <!-- Loading skeleton while fetching clients -->
                    <div v-if="loading">
                        <div class="skeleton skeleton-text skeleton-text__body" v-for="n in 12" :key="n" />
                    </div>

                    <!-- Display message when no clients match search criteria -->
                    <EmptyCard v-if="isEmpty && !loading" text="No customer found" />

                    <!-- Clients list grouped by alphabet -->
                    <div v-else v-for="(data, index) in customers" :key="index" class="clinet-by-alphabet-container">
                        <!-- Alphabet letter header -->
                        <h4 class="client-letter">{{ index }}</h4>
                        <!-- Individual client items -->
                        <v-list-item @click="handleClientClick(item)" class="client-list-item" v-ripple
                            v-for="item in data" :key="item.id">
                            <div class="client-list divider">
                                <!-- Client avatar/image -->
                                <div class="client-avatar">
                                    <img v-if="item.image" class="avatar-img" :src="item.image" alt="Image" />
                                    <h1 v-else>{{ item.fname.toUpperCase()[0] }}</h1>
                                </div>
                                <!-- Client details -->
                                <div class="client-info">
                                    <h3 class="client-name capitalize-first">
                                        {{ item.name }} {{ item.isGuest == '1' ? '(G)' : '' }}
                                    </h3>
                                    <!-- Email shown only if user has permission -->
                                    <p v-if="isPermissionGrantHandler('view_contact_details')" class="client-email">
                                        {{ item.email }}
                                    </p>
                                </div>
                            </div>
                        </v-list-item>
                    </div>
                </div>
            </div>
        </v-card>
    </div>
</template>

<script setup>
import { useClientStore } from "@/store/client";
import _ from "lodash";
import EmptyCard from "~/components/reusable/empty-card.vue";
import useCustomer from "@/composables/useCustomer";

const { getCustomerListForSidebar } = useCustomer();
const store = useClientStore();

const customers = ref(null);          // Stores grouped customer list
const allCustomers = ref(null);       // Stores complete customer list
const searchTerm = ref("");           // Tracks search input value
const loading = ref(false);           // Controls loading state
const isEmpty = ref(false);  
         // Tracks empty search results state

// Props definition
const props = defineProps({
    currentView: { type: String },              // Current view state
    context: { type: String },                  // Component context (quick-sale/calendar)
    currentViewBack: { type: String },          // Previous view to return to
    permission: { default: true, type: Boolean } // User permissions
});

// Event emitters
const emit = defineEmits(['current-view-update', 'set-client']);

// Handle client selection
const handleClientClick = (data) => {
    handleCurrentViewClick(props.currentViewBack, data);
};

// Handle view navigation and client data management
const handleCurrentViewClick = (view, data) => {
    emit('current-view-update', view);
    if (props.context === 'quick-sale') {
        if (data) {
            store.quickSaleData = data;
        }
    } else if (props.context === "calendar") {
        emit('set-client', data);
    } else if (data) {
        store.data = data;
    }
}

// Watch for search term changes and filter customers accordingly
watch(
    () => searchTerm.value,
    () => {
        if (searchTerm.value.length >= 0) {
            let keyword = searchTerm.value.toLowerCase();
            const filteredCustomers = allCustomers.value.filter(
                ({ name, email }) =>
                    name.toLowerCase().startsWith(keyword) ||
                    email.toLowerCase().startsWith(keyword)
            );
            if (filteredCustomers.length) {
                customers.value = _.groupBy(filteredCustomers, (item) =>
                    item.name.charAt(0).toUpperCase()
                );
                isEmpty.value = false;
            }
            else {
                isEmpty.value = true;
                customers.value = {};
            }
        } else {
            customers.value = _.groupBy(allCustomers.value, (item) => item.name.charAt(0).toUpperCase());
        }
    }
);

// Fetch customer list on component mount


onBeforeMount(async () => {
  if (store.data) {
    // Use cached data
    allCustomers.value = store.data;
    customers.value = _.groupBy(store.data, (item) => item.name.charAt(0).toUpperCase());
    return;
  }

  loading.value = true;
  const { data } = await getCustomerListForSidebar();
  allCustomers.value = data;
  customers.value = _.groupBy(data, (item) => item.name.charAt(0).toUpperCase());
  store.data = data; // Save to store
  loading.value = false;
});


// onBeforeMount(async () => {
//     loading.value = true;
//     const { data } = await getCustomerListForSidebar();
//     allCustomers.value = data;
//     customers.value = _.groupBy(data, (item) => item.name.charAt(0).toUpperCase());
//     loading.value = false
// });
</script>

<style scoped src="../../../pages/new-appointment.css" />
<style scoped src="../../../pages/client/client.css" />
<style scoped>
.sidebar-search-container {
    margin: 0 1.5rem 1rem 1.5rem !important;
}
</style>