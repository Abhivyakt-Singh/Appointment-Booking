<template>
    <div v-if="currentView === 'client-list'" class="side-bar-container client-sidebar appointment-sidebar">
        <v-card style="height:100vh">
            <div class="sidebar-header">
                <v-icon @click="handleCurrentViewClick(currentViewBack)" icon="mdi-keyboard-backspace" size="24"
                    color="#566A7F"></v-icon>
                <p class="card-title-text">
                    Select Client
                </p>
                <p />
            </div>
            <div class="sidebar-card-content">
                <div class="sidebar-search-container mb-4">
                    <input placeholder="Search by name, email or phone" type="search" v-model="searchTerm" >
                    <v-icon icon="mdi-magnify" size="22" color="#566A7F"></v-icon>
                </div>
                <div class="sidebar-card-main">
                    <h3 v-if="permission" @click="handleCurrentViewClick('add-new-client')" class="blue_font">
                        <v-icon size="30">mdi-plus-circle</v-icon> Add New Client
                    </h3>
                    <div v-if="loading">
                        <div v-for="i in 12" :key="i" class="skeleton skeleton-text skeleton-text__body" />
                    </div>
                    <div v-else v-for="(data, index) in customers" :key="data.id" class="clinet-by-alphabet-container">
                        <h4 class="client-letter">{{ index }}</h4>
                        <v-list-item @click="handleCurrentViewClick(currentViewBack, item)" class="client-list-item"
                            v-ripple v-for="item in data" :key="item.id">
                            <div class="client-list divider">
                                <div class="client-avatar">
                                    <img v-if="item.image" class="avatar-img" :src="item.image" alt="Image" />
                                    <h1 v-else>{{ item.fname.toUpperCase()[0] }}</h1>
                                </div>
                                <div class="client-info">
                                    <h3 class="client-name capitalize-first">{{ item.name }} {{ item.isGuest == '1'?'(G)':'' }}</h3>
                                    <p class="client-email">{{ item.email }}</p>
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
import _ from "lodash";
import { useClientStore } from "@/store/client";

const props = defineProps({
    currentView: { type: String },
    context: { type: String },
    currentViewBack: { type: String },
    permission:{ default: true, type: Boolean }
})

const emit = defineEmits(['current-view-update']);

const { getCustomerList } = useCustomer();
const store = useClientStore();
const customers = ref(null);
const allCustomers = ref(null);
const customer = ref(null);
const loading = ref(false);
const searchTerm = ref("");

const handleCurrentViewClick = (view, data) => {
    emit('current-view-update', view);
    if (props.context === 'quick-sale') {
        if (data) {
            store.quickSaleData = data
        }
    } else if(props.context == "calendar"){
        emit('set-client', data);
    }
     else {
        if (data) {
            store.data = data;
        }
    }
}

watch(
  () => searchTerm.value,
  () => {
    if (searchTerm.value.length >= 3) {
      let keyword = searchTerm.value.toLowerCase();
      const filteredCustomers = allCustomers.value.filter(
        ({ name, email }) =>
          name.toLowerCase().includes(keyword) ||
          email.toLowerCase().includes(keyword)
      );
      if (filteredCustomers.length) {
        customers.value = _.groupBy(filteredCustomers, (item) =>
          item.name.charAt(0).toUpperCase()
        );
      }
    } else {
        customers.value = _.groupBy(allCustomers.value, (item) => item.name.charAt(0).toUpperCase());
    }
  }
);

onBeforeMount(async () => {
    loading.value = true
    let { data } = await getCustomerList();
    allCustomers.value = data;
    customers.value = _.groupBy(data, (item) => item.name.charAt(0).toUpperCase());
    customer.value = data[0];
    loading.value = false
});
</script>

<style scoped>
.sidebar-search-container{
margin: 0 1.5rem 1rem 1.5rem !important;
}
</style>
<style scoped src="../../../pages/new-appointment.css" />
<style scoped src="../../../pages/client/client.css" />