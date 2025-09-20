<template>
  <div class="side-bar-container">
    <v-card style="height: 100%">
      <div class="sidebar-header">
        <v-icon icon="mdi-keyboard-backspace" size="24" color="#566A7F" @click="store.close"></v-icon>
        <p class="card-title-text">Assign Services</p>
        <p />
      </div>
      <div class="sidebar-card-content">
        <div class="sidebar-search-container">
          <input placeholder="Search services..." type="search" v-model="searchTerm" />
          <v-icon icon="mdi-magnify" size="22" color="#566A7F"></v-icon>
        </div>
        <div class="select-all-container">
          <div @click="handleSelectAll(selectAll)" class="select-container">
            <div class="radio-container"
              :class="selectedServices.length === selectedCategory.length && 'active-staff-radio'">
              <v-icon icon="mdi-check" size="18" color="#fff"></v-icon>
            </div>
            <h4 class="select-text">Select All</h4>
          </div>
        </div>
        <div class="sidebar-card-main">
          <div v-if="loading">
            <div v-for="n in 12" :key="n" class="skeleton skeleton-text skeleton-text__body"></div>
          </div>
          <v-card v-else v-for="serviceData in servicesData" :key="serviceData.id" class="card-content">
            <ServiceList :isChecked="isChecked" type="checkbox" :parentItem="serviceData"
              :handleServiceSelection="handleServiceSelection" :handleSubSelectAll="handleSubSelectAll"
              :selectedServices="selectedServices" />
          </v-card>
        </div>
      </div>
    </v-card>
    <div class="select-service-btn-container">
      <v-btn @click="selectedServiceHandler" color="#002478" class="select-service-btn">
        <p>Select ({{ selectedServices.length }})</p>
      </v-btn>
    </div>
  </div>
</template>

<script setup>
import ServiceList from "@/components/service/service-item.vue"
import { useServiceStore } from "@/store/service";

const props = defineProps({
  existedServices: { type: Array },
  selectedLocationId: { type: Number },
});

const emit = defineEmits(["getServicesDataHandler", "getSelectedServicesEmit"]);

const { getServiceCategoryWithServicesByLocationId, getServiceCategoryWithServices } = useService();
const store = useServiceStore();

const servicesData = ref([]);
const allServicesData = ref([]);
const selectedServices = ref([]);
const isChecked = ref([]);
const selectedCategory = ref([]);
const servicesValueByLocationId = ref([]);
const selectAll = ref(true)
const loading = ref(false)
const searchTerm = ref('')


const handleSubSelectAll = (e, category) => {
  if (e) {
    //add all the services from selectedCategory to selectedServices  are not already in selectedServices
    selectedServices.value = [
      ...selectedServices.value,
      ...category?.filter((item) => !selectedServices.value?.includes(item)),
    ];
    isChecked.value = selectedServices.value?.map((item) => item.id);
  } else {
    //remove all the services from selectedServices that are in selectedCategory
    selectedServices.value = selectedServices.value.filter(
      (i) => !category.find((f) => f.id === i.id)
    );
    isChecked.value = selectedServices.value?.map((item) => item.id);
  }
};

const handleSelectAll = (e) => {
  if (e) {
    selectedServices.value = selectedCategory.value;
    isChecked.value = selectedCategory.value?.map((item) => item.id);
    selectAll.value = false
  } else {
    selectedServices.value = [];
    isChecked.value = [];
    selectAll.value = true
  }
};

const handleServiceSelection = (event, service) => {
  if (event) {
    selectedServices.value = [...selectedServices.value, service];
    isChecked.value = [...isChecked.value, service.id];
  } else {
    selectedServices.value = selectedServices.value.filter(
      (item) => item.id !== service.id
    );
    isChecked.value = isChecked.value.filter((item) => item !== service.id);
  }
};

const selectedServiceHandler = async () => {
  const servicesDataValue = computed(() =>
    servicesData.value
      .map((item) => ({
        ...item,
        services: selectedServices.value.filter(
          (cat) => cat.category_id == item.id
        ),
      }))
      .filter((item) => item.services.length > 0)
  );
  emit("getSelectedServicesEmit", servicesDataValue.value, isChecked.value);
  store.close();
};

// Function to flatten the services array
const getSelectedServicesValue = (data) => {
  return data?.flatMap((category) => category.services);
}

// Function to filter services by locationId
const filteredServicesByLocationIdHandler = (data, locationId) =>
  data
    .filter((item) =>
      item.services.some((service) =>
        service.locations.some((location) => location.id === locationId)
      )
    )
    .map((item) => ({
      ...item,
      services: item.services.filter((service) =>
        service.locations.some((location) => location.id === locationId)
      ),
    }));

// Watch the reactive properties and execute the logic
watch(
  () => props.selectedLocationId,
  () => {
    const data = filteredServicesByLocationIdHandler(
      servicesValueByLocationId.value,
      props.selectedLocationId
    );
    servicesData.value = data.filter((item) => item.services.length > 0);
    if (!props?.existedServices) {
      isChecked.value = []
      selectedServices.value = []
    }
    selectedCategory.value = data.flatMap((category) => category.services);
  }
);

watch(
  () => props.existedServices?.length,
  () => {
    selectedServices.value = props.existedServices ? getSelectedServicesValue(props.existedServices) : [];
    isChecked.value = selectedServices.value.map((item) => item.id);
  }
);

onBeforeMount(async () => {
  loading.value = true
  let data = {};
  if (props.selectedLocationId) {
    data = await getServiceCategoryWithServicesByLocationId(props.selectedLocationId);
  } else {
    data = await getServiceCategoryWithServices();
  }
  data = data.data;
  emit("getServicesDataHandler", data);
  loading.value = false
  servicesValueByLocationId.value = data;
  servicesData.value = data.filter((item) => item.services.length > 0);
  allServicesData.value = servicesData.value
  selectedCategory.value = data.flatMap((category) => category.services);
  if (props.existedServices?.length) {
    selectedServices.value = getSelectedServicesValue(props.existedServices);
    isChecked.value = selectedServices.value.map((item) => item.id);
  }
});

watch(() => searchTerm.value, () => {
  if (searchTerm.value) {
    servicesData.value = allServicesData.value.filter((item) => item.name.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
      item.services.some((service) => service.name.toLowerCase().includes(searchTerm.value.toLowerCase()))
    )
  }
})
</script>

<style scoped src="../../pages/client/add-client/add-client.css" />
<style scoped src="../../pages/staff/add-staff/add-staff.css" />
<style scoped>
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
</style>