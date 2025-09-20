<template>
  <div class="side-bar-container" v-if="clientStore.isOpen">
    <v-card style="height: 100%">
      <div class="sidebar-header">
        <p />
        <p class="card-title-text">Assign Client</p>
        <v-icon icon="mdi-close" size="24" color="#566A7F" @click="clientStore.close"></v-icon>
      </div>
      <div class="sidebar-search-container">
        <input placeholder="Search Clent by name.." type="search" v-model="searchTerm" />
        <v-icon icon="mdi-magnify" size="22" color="#566A7F"></v-icon>
      </div>

      <div class="select-all-container">
        <div class="select-container" @click="selectAllClients">
          <div class="radio-container" :class="{ 'active-staff-radio': selectedClients.length === clients.length }">
            <v-icon icon="mdi-check" size="18" color="#fff"></v-icon>
          </div>
          <h4 class="select-text">Select All</h4>
        </div>
      </div>

      <div class="sidebar-card-main">
        <h2 v-if="props.filteredClients && !props.filteredClients.length">
          Please Select Location First!
        </h2>
        <template v-else>
          <div v-if="loading">
            <div v-for="item in
              Array.from({ length: 15 }, (_, index) => ({ id: index }))
            " class="skeleton  skeleton-text skeleton-text__body"></div>
          </div>
          <div :class="isClientSelected(client) && 'active-staff-list'" @click="handleClientSelection(client)" v-else
            v-ripple class="assign-services-list" :key="client?.id" v-for="client in clients">
            <div class="staff-flex-row">
              <div class="staff-border">
                <img v-if="client?.image" :src="client?.image" alt="staff-img" />
                <h1 class="capitalize-first" v-else>{{ client.name[0] + " " }}</h1>
              </div>
              <h5 class="sidebar-staff-name- capitalize-first">
                {{ client?.name }}
              </h5>
            </div>
            <div class="radio-container" :class="isClientSelected(client) && 'active-staff-radio'">
              <v-icon icon="mdi-check" size="18" color="#fff"></v-icon>
            </div>
          </div>
        </template>
      </div>
      <div class="select-service-btn-container">
        <v-btn color="#002478" class="select-service-btn" @click="selectedClientHandler">
          <p>Select ({{ selectedClients.length }})</p>
        </v-btn>
      </div>
    </v-card>
  </div>
</template>

<script setup>
import { usePushClientStore } from "@/store/pushClients";

const emit = defineEmits(["getSelectedClientEmit"]);
const props = defineProps({
  filteredClients: { type: Array },
  existedClients: { type: Array },
  locations: { type: Array }
});

const clientStore = usePushClientStore();
const { getCustomerList } = useCustomer();
const clients = ref([]);
const allClients = ref([]);
const selectedClients = ref([]);
const isChecked = ref([]);
const loading = ref(false);
const searchTerm = ref("");

const selectAllClients = () => {
  if (selectedClients.value.length === clients.value.length) {
    selectedClients.value = [];
  } else {
    selectedClients.value = [...clients.value];
  }
};

const selectedClientHandler = () => {
  clientStore.data = selectedClients.value;
  isChecked.value = selectedClients.value?.map((item) => item.id);
  emit("getSelectedClientEmit", selectedClients.value, isChecked.value);
  clientStore.close();
};

const isClientSelected = (args) => {
  return selectedClients.value.some(
    (selectedClient) => selectedClient.id === args.id
  );
};

const handleClientSelection = (args) => {
  const index = selectedClients?.value?.findIndex(
    (client) => client.id === args?.id
  );
  if (index === -1) {
    selectedClients.value.push(args);
  } else {
    selectedClients.value.splice(index, 1);
  }
};

watch(() => props.existedClients, (newVal, oldVal) => {
  if (newVal) {
    selectedClients.value = newVal
  }
});

//apply search filter
watch(searchTerm, () => {
  if (searchTerm.value) {
    let keyword = searchTerm.value.trim().toLowerCase();
    const filteredProduct = allClients.value.filter(({ name }) =>
      name.toLowerCase().includes(keyword)
    );
    if (filteredProduct.length) {
      clients.value = filteredProduct;
    } else {
      clients.value = [];
    }
  } else {
    clients.value = allClients.value
  }
})

onBeforeMount(async () => {
  loading.value = true
  const { data } = await getCustomerList();
  clients.value = props?.locations ? data?.filter((item) => props?.locations?.includes(item?.location_id)) : data;
  let newClient = [];
  clients.value.forEach(e => {
    if (e.fcm_token != null && e.clint_push_notification == 1) {
      newClient.push(e);
    }
  });
  clients.value = newClient;
  loading.value = false
  if (props.existedClients?.length && clients.value.length) {
    selectedClients.value = clients.value.filter((client) =>
      props.existedClients?.some(
        (item) => (item.client_id || item.id) === client.id
      )
    );
    isChecked.value = selectedClients.value?.map((item) => item.id);
  }
  allClients.value = clients.value
});
</script>

<style scoped src="../../pages/client/add-client/add-client.css" />
<style scoped src="../../pages/staff/add-staff/add-staff.css" />
<style scoped src="../../pages/setting/business-detail/business-detail.css" />
<style scoped src="../../pages/services/add-services/add-services.css" />
<style scoped>
.sidebar-card-main {
  padding: 1rem;
  padding-bottom: 5rem;
}

.select-all-container {
  padding-top: 1rem;
  border-bottom: 0.1rem solid #566a7fcc;
}

.select-container {
  display: flex;
  align-items: center;
  column-gap: .5rem;
  padding: 1rem 2rem !important;
  cursor: pointer;
}

.radio-container {
  border: .1rem solid #002478;
  border-radius: 3rem;
  width: 1.8rem;
  height: 1.8rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.active-staff-radio {
  background-color: #002478;
}

.select-text {
  font-size: 1.4rem;
  color: #444053 !important
}

.sidebar-search-container {
  margin: 0 2rem;
}

.assign-services-list {
  background-color: #fff;
  border-radius: 0.5rem;
  padding: 0.5rem 1rem;
  display: flex;
  align-items: center;
  box-shadow: 0px 1px 4px 0px #00000040;
  justify-content: space-between;
  margin-bottom: 1rem;
  cursor: pointer;
}

.assign-services-list:hover {
  background-color: #eef3ff;
}

.active-staff-list {
  background-color: #eef3ff;
}

.active-staff-radio {
  background-color: #002478 !important;
}

.staff-border {
  border: 0.1rem solid #002478;
  border-radius: 100rem;
  width: 4rem;
  height: 4rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.staff-border img {
  width: 3.2rem;
  height: 3.2rem;
  border-radius: 100rem;
}

.sidebar-staff-name- {
  color: #566a7f;
  font-size: 1.2rem;
}

.staff-flex-row {
  display: flex;
  align-items: center;
  column-gap: 1.4rem;
}

.radio-container {
  width: 1.8rem;
  height: 1.8rem;
  border: 0.1rem solid #002478;
  background-color: #fff;
  border-radius: 10rem;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>