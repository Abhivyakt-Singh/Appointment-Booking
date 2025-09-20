<template>
  <v-form class="main" @submit.prevent="onSubmitHandler">
    <Header fromPage="Setting" title="Add-Ons" subtitle="Add New Add-on" btnContained="Save" toPage="/setting/add-ons"
      centerPage="/setting/add-ons" btnContainedType="sumbit" :isSubmitting="isSubmitting" :crossIcon="true"
      :headerBtnContain="true" />
    <MobileHeader title="Add New Add-on" fromPage="/setting/add-ons" blank=" " />
    <div class="card-container">
      <div class="card-main">
        <div class="content-container">
          <div class="info-left none">
            <h5>Basic Add-on details</h5>
            <p class="">Add resource name and some short description.</p>
          </div>
          <v-card class="input-card">
            <div class="input-container mtInput">
              <v-text-field class="details-input" density="comfortable" color="#002478"
                v-model.trim="addonsInfo.addon_name" :rules="[(v) => !!v || 'Name is required!']" label="Add-on Name"
                variant="outlined" />
            </div>
            <div class="input-container mtInput">
              <v-select class="select-input" density="comfortable" label="Add-on Type*" color="#002478" :items="[
                { title: 'Product', value: 0 },
                { title: 'Service', value: 1 },
                { title: 'Add-Finish', value: 2 },
              ]" variant="outlined" v-model="addonsInfo.type" />
              <v-switch hide-details inset color="#00be70" value="#00be70" v-model="addonsInfo.charge_service_tax"
                :true-value="1" :false-value="0" class="custom-switch">
                <template v-slot:label>
                  <p class="input__label">Charge Service Tax</p>
                </template>
              </v-switch>
            </div>
            <div class="input-container mtInput">
              <v-select class="select-input" density="comfortable" label="Duration*" color="#002478"
                :items="durationItems" :item-title="title" :item-value="value" variant="outlined"
                :disabled="addonsInfo.type == 0" v-model.number="addonsInfo.duration" />
              <v-text-field :prefix="businessState?.currency" class="details-input" density="comfortable"
                color="#002478" v-model.number="addonsInfo.price" label="Price*($)" variant="outlined" />
            </div>
            <div class="input-container mtInput">
              <v-textarea class="details-input" density="comfortable" color="#002478"
                v-model.trim="addonsInfo.description" label="Description" placeholder="Write description here..."
                variant="outlined" />
            </div>
          </v-card>
        </div>
        <div class="content-container pb-2">
          <div class="info-left ">
            <h5>Assigned Services</h5>
            <p class="">Add services you want to include for this add-ons</p>
          </div>
          <v-card class="input-card">
            <div class="selected-services-container title">
              <h5>
                Selected Services({{
                  selectedServices?.flatMap(({ services }) => services).length
                }})
              </h5>
              <div @click="store.open" v-if="selectedServices.length" v-ripple class="edit-btn">
                <v-icon icon="mdi-pencil" size="18" color="#002478" />
                <span class="Edit-btn"> Edit Service </span>
              </div>
            </div>
            <div class="search-service m-hide">
              <v-icon icon="mdi-magnify" size="18" color="rgb(86, 106, 127)" />
              <input placeholder="Search Services" v-model.trim="searchService" />
            </div>
            <div v-if="selectedServices.length" class="m-hide">
              <ServiceCards :data="filteredSearchServices.length ? filteredSearchServices : selectedServices" />
            </div>
            <div v-else>
              <AddServices @click="store.open"
                cardText=" Assign services for this Add-ons to be available for booking." />
            </div>
          </v-card>
        </div>
      </div>
    </div>
    <div class="Save hide-desktop both-btn">
      <v-btn class="btn-containined" @click="onSubmitHandler">
        <span class="btn-containined">Save</span>
      </v-btn>
    </div>
    <template v-if="store.isOpen">
      <ServiceModal @getSelectedServicesEmit="getSelectedServicesEmit" :existedServices="selectedServices" />
    </template>
    <ToastModal />
  </v-form>
</template>

<script setup>
import ToastModal from "@/components/toast-modal";
import ServiceModal from "@/modals/serviceModal";
import { useServiceStore } from "@/store/service";
import Header from "@/components/reusable/header.vue";
import MobileHeader from "@/components/reusable/mobile-header.vue";
import ServiceCards from "@/components/service/service-cards.vue";
import AddServices from "@/components/service/add-services.vue";
import { useToasterStore } from "~/store/toaster";

definePageMeta({ layout: false });
useHead({ title: "Setting/Add-ons/Add-addons" });

const { createAddons } = useAddons();
const toasterStore = useToasterStore();
const store = useServiceStore();
const { $router } = useNuxtApp();

const businessState = ref('');
const selectedServices = ref([]);
const searchService = ref("");
const filteredSearchServices = ref([]);
const isSubmitting = ref(false);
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
  addonsInfo.value.services = servicesIds;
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
    !addonsInfo.value.addon_name
  ) {
    toasterStore.error({ text: "Please Correct All Form Errors" });
    isSubmitting.value = !isSubmitting.value;
    return;
  }

  if (!addonsInfo.value.services.length) {
    toasterStore.error({ text: "At Least Select One Service" });
    isSubmitting.value = !isSubmitting.value;
    return;
  }

  const { status } = await createAddons(addonsInfo.value);

  if (status) {
    toasterStore.success({ text: "Addons Created Successfully" });
    $router.back();
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
  }
  isSubmitting.value = !isSubmitting.value;
};

onBeforeMount(async () => {
  const currency = localStorage.getItem("business")
  businessState.value = JSON.parse(currency || {})
});
</script>

<style scoped src="../../../client/add-client/add-client.css" />
<style scoped src="../../../staff/add-staff/add-staff.css" />
<style scoped src="../add-ons.css" />
<style scoped>
.input-card {
  box-shadow: 0px 1px 4px rgba(0, 0, 0, 0.15) !important;
}

:deep(.custom-switch .v-switch__thumb) {
  color: white !important;
}

@media (max-width: 950px) {
  .pb-2 {
    padding-bottom: 2rem !important;
  }

  .services-container {
    display: none !important;
  }

  .card-main {
    height: calc(90vh - 10rem);
    overflow: scroll;
  }

  .input-container {
    align-items: flex-start;
  }

  .both-btn .v-btn {
    width: 100%;
    margin-bottom: 0.3rem;
  }

  .main {
    padding-bottom: 10rem;
  }

  .hide-desktop {
    border-top: none !important;
  }

  .card-main {
    height: calc(100vh - 8rem);
  }

  .card-container {
    height: calc(100vh - 8rem);
  }

  .Save {
    bottom: 0;
    padding: 0 1rem 0.5rem 1rem;
  }

  .m-hide {
    display: none;
  }

  .input__label {
    font-size: var(--font-size-small) !important;
  }
}
</style>