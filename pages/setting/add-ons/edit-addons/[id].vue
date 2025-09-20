<template>
  <v-form @submit.prevent="onSubmitHandler" class="main">
    <div v-if="isLoading">
      <div class="loader-container">
        <v-progress-circular color="#002478" indeterminate />
      </div>
    </div>
    <div v-else>
      <Header fromPage="Setting" title="Add-Ons" subtitle="Edit Add-on" btnBorder="Delete" btnContained="Save"
        toPage="/setting/add-ons" centerPage="/setting/add-ons" btnContainedType="sumbit" :crossIcon="true"
        :headerBtnContain="true" @onSomeDeleteHandler="onSomeDeleteHandler" :isSubmitting="isSubmitting"
        :isDeleting="isDeleting" />
      <MobileHeader title="Edit Add-on" fromPage="/setting/add-ons" blank=" " />
      <div class="card-container">
        <div class="card-main">
          <div class="content-container">
            <div class="info-left">
              <h5>Basic Add-on details</h5>
              <p>Add resource name and some short description.</p>
            </div>
            <v-card class="input-card">
              <div class="input-container mtInput">
                <v-text-field class="details-input" density="comfortable" color="#002478" model-value=""
                  label="Add-on Name" variant="outlined" v-model="addonsInfo.addon_name" />
              </div>
              <div class="input-container mtInput">
                <v-select class="select-input" density="comfortable" label="Pricing Type*" color="#002478" :items="[
                  { title: 'Product', value: 0 },
                  { title: 'Service', value: 1 },
                  { title: 'Add-Finish', value: 2 },
                ]" variant="outlined" v-model="addonsInfo.type" />
                <v-switch v-model="addonsInfo.charge_service_tax" :true-value="1" :false-value="0" hide-details inset
                  color="#00be70" value="#00be70" class="custom-switch">
                  <template v-slot:label>
                    <p class="input__label">Charge Service Tax</p>
                  </template>
                </v-switch>
              </div>
              <div class="input-container mtInput">
                <v-select class="select-input" density="comfortable" label="Duration*" color="#002478"
                  :items="durationItems" :item-title="title" :item-value="value" variant="outlined"
                  :disabled="addonsInfo.type == 0" v-model="addonsInfo.duration"
                  :rules="[(v) => !!v || 'Duration is required!']" />
                <v-text-field :prefix="businessState?.currency" class="details-input" density="comfortable"
                  color="#002478" v-model.number="addonsInfo.price" label="Price*($)" variant="outlined"
                  :rules="[(v) => !!v || 'Price is required!']" />
              </div>
              <div class="input-container mtInput">
                <v-textarea class="details-input" density="comfortable" color="#002478" v-model="addonsInfo.description"
                  label="Description" placeholder="Write  description here..." variant="outlined" />
              </div>
            </v-card>
          </div>
          <div class="content-container ">
            <div class="info-left">
              <h5>Assigned Services</h5>
              <p>Add services you want to include for this resource</p>
            </div>
            <v-card class="input-card">
              <div class="selected-services-container title">
                <h5>
                  Selected Services({{
                    selectedServices.flatMap((item) => item.services).length
                  }})
                </h5>
                <div @click="store.open" v-ripple class="edit-btn">
                  <v-icon icon="mdi-pencil" size="18" color="#002478"></v-icon>
                  <span class="Edit-btn"> Edit Service </span>
                </div>
              </div>
              <div class="search-service hide-mobile">
                <v-icon icon="mdi-magnify" size="22" color="#566A7F"></v-icon>
                <input placeholder="Search Services" v-model.trim="searchService" />
              </div>
              <div v-if="selectedServices.length" class="hide-mobile">
                <ServiceCards :editData="filteredSearchServices.length
                  ? filteredSearchServices
                  : selectedServices
                  " :isEditabled="true" />
              </div>
            </v-card>
          </div>
        </div>
      </div>
      <div class="Save hide-desktop both-btn">
        <v-btn class="btn-border" @click="onSomeDeleteHandler">
          <span class="">Delete</span>
        </v-btn>
        <v-btn class="btn-containined" @click="onSubmitHandler">
          <span class="btn-containined">Save</span>
        </v-btn>
      </div>
      <StickyBottom />
      <ServiceModal @getSelectedServicesEmit="getSelectedServicesEmit" :existedServices="selectedServices"
        v-if="store.isOpen" />
      <ToastModal />
    </div>
  </v-form>
</template>

<script setup>
import ServiceModal from "@/modals/serviceModal";
import { useServiceStore } from "@/store/service";
import ToastModal from "@/components/toast-modal";
import { useToasterStore } from "~/store/toaster";
import Header from "@/components/reusable/header.vue";
import MobileHeader from "@/components/reusable/mobile-header.vue";
import StickyBottom from "@/components/reusable/sticky-bottom.vue";
import ServiceCards from "@/components/service/service-cards.vue";

definePageMeta({ layout: false });
useHead({ title: "Setting/Add-ons/Edit add-ons" });

const { showAddonsById, updateAddons, deleteAddons } = useAddons();
const { getServiceCategoryWithServices } = useService();
const store = useServiceStore();
const route = useRoute();
const toasterStore = useToasterStore();
const { $router } = useNuxtApp();

const businessState = ref('');
const selectedServices = ref([]);
const searchService = ref("");
const filteredSearchServices = ref([]);
const isSubmitting = ref(false);
const isDeleting = ref(false);
const isLoading = ref(false);
const addonsInfo = ref({
  addon_name: "",
  description: "",
  price: 0,
  duration: 0,
  status: 1,
  charge_service_tax: 0,
  type: 0,
  services: [],
});

const durationItems = computed(() => {
  let items = [{ title: `Not set`, value: 0 }];
  for (let i = 5; i <= 240; i += 5) {
    items.push({ title: `${i} min`, value: i });
  }
  return items;
});

const getSelectedServicesEmit = (services, servicesIds) => {
  selectedServices.value = services;
};

watch(
  () => searchService.value,
  () => {
    if (searchService.value.length >= 3) {
      const keyword = searchService.value.toLowerCase();
      filteredSearchServices.value = selectedServices.value.map((cat) => ({
        ...cat,
        services: cat.services.filter(({ name }) =>
          name.toLowerCase().includes(keyword)
        ),
      }));
    } else {
      filteredSearchServices.value = [];
    }
  }
);

const onSubmitHandler = async () => {
  isSubmitting.value = !isSubmitting.value;
  if (
    !addonsInfo.value.addon_name ||
    addonsInfo.value.price <= 0
  ) {
    toasterStore.error({ text: "Please Correct All Form Errors" });
    isSubmitting.value = !isSubmitting.value;
    return;
  }

  let servicesIds = selectedServices.value.flatMap(({ services }) =>
    services.map(({ id }) => id)
  );

  if (!servicesIds.length) {
    toasterStore.error({ text: "At Least Select One Service" });
    isSubmitting.value = !isSubmitting.value;
    return;
  }

  const { status } = await updateAddons({
    ...addonsInfo.value,
    addons_id: route.params.id,
    services: servicesIds,
  });

  if (status) {
    toasterStore.success({ text: "Addons Updated Successfully" });
    $router.back();
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
  }
  isSubmitting.value = !isSubmitting.value;
};

const onSomeDeleteHandler = async () => {
  if (isPermissionGrantHandler("delete_add_ons")) {
    toasterStore.error({ text: "you don't have enough permission" });
    return;
  }
  isDeleting.value = !isDeleting.value;
  const { status } = await deleteAddons(route.params.id);
  if (status) {
    toasterStore.success({ text: "Addons Deleted Successfully" });
    $router.back();
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
  }
  isDeleting.value = !isDeleting.value;
};

const getFilterData = (mainData, data) =>
  mainData
    .map((brand) => ({
      ...brand,
      services: brand.services.filter((service) =>
        data.some(
          (item) =>
            parseInt(item.category_id) === parseInt(service.category_id) &&
            parseInt(item.id) === parseInt(service.id)
        )
      ),
    }))
    .filter((brand) => brand.services.length > 0);

onBeforeMount(async () => {
  const currency = localStorage.getItem("business")
  businessState.value = JSON.parse(currency || {})
  isLoading.value = !isLoading.value;
  const { data } = await showAddonsById(route.params.id);
  const { data: resServices } = await getServiceCategoryWithServices();
  addonsInfo.value = {
    ...data,
    duration: +data.duration,
    price: +data.price,
    charge_service_tax: +data.charge_service_tax,
    type: +data.type,
  };
  selectedServices.value = getFilterData(resServices, data.services);
  isLoading.value = !isLoading.value;
});
</script>

<style scoped src="../../../client/add-client/add-client.css" />
<style scoped src="../../../staff/add-staff/add-staff.css" />
<style scoped>
:deep(.v-card--variant-elevated) {
  box-shadow: var(--shadow) !important;
}

:deep(.custom-switch .v-switch__thumb) {
  color: white !important;
}

@media (max-width: 950px) {
  .input-container {
    align-items: flex-start;
  }

  .card-container {
    height: calc(100vh - 10rem) !important;
  }

  .both-btn .btn-border {
    color: var(--red-font);
    border: 1px solid var(--red-font);
    font-size: var(--font-size-small);
    font-weight: var(--font-weight-bold);
  }

  .main {
    padding-bottom: 5rem;
  }

  .input__label {
    font-size: var(--font-size-small) !important;
  }

  .v-btn {
    letter-spacing: 0 !important;
  }

  .hide-mobile {
    display: none;
  }

  .info-left p {
    width: 100%;
  }
}
</style>