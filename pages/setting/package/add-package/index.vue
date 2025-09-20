<template>
  <v-form class="main" @submit.prevent="onSubmitHandler">
    <Header fromPage="Setting" title="Packages" subtitle="Create New Package" btnContained="Save"
      toPage="/setting/package/manage-package" btnContainedType="sumbit" :isSubmitting="isSubmitting" :crossIcon="true"
      centerPage="/setting/package" :headerBtnContain="true" />
    <MobileHeader title="Create New Package" fromPage="/setting/package/manage-package" blank=" " />
    <div class="card-container">
      <div class="card-main">
        <div class="content-container">
          <div class="info-left">
            <h5>Add New Package</h5>
            <p>Add the service group, Quantity and group price included in the package.</p>
          </div>
          <v-card class="input-card">
            <div class="input-container w-50 mtInput">
              <v-text-field class="details-input" density="comfortable" color="#002478" v-model="packageInfo.name"
                label="Package Plan Name" variant="outlined"
                :rules="[(v) => !!v || 'Package Name is required!']"></v-text-field>
            </div>
            <div class="table-container__ table-container mt-1-5">
              <div class="td-col-head ta-c ">
                <h5>
                  Service Group
                </h5>
              </div>
              <div class="td-col-head ta-c">
                <h5>
                  Discount Price
                </h5>
              </div>
              <div class="td-col-head ta-c">
                <h5>
                  Quantity
                </h5>
              </div>
              <div class="td-col-head ta-c">
                <h5>
                  Group Price
                </h5>
              </div>
            </div>
            <div>
              <div v-for="(
                services_group, indexGroup
              ) in packageInfo?.service_group" :key="indexGroup" class="table-container-row-">
                <div class="table-container  table-container__">
                  <div class="">
                    <div v-for="(name, index) in services_group?.names" :key="index"
                      class="td-col-head service-group flex-1-4">
                      <div class="service-container">
                        <p v-if="index === 0">
                          {{ name?.name }}
                        </p>
                        <p v-else>
                          Or {{ name?.name }}
                        </p>
                        <v-icon icon="mdi-delete" size="18" color="#FC5A5A"
                          @click="deleteServiceItem(indexGroup, index, name.id)"></v-icon>
                      </div>
                    </div>
                  </div>
                  <div class="td-col-head">
                    <h5>
                      {{ businessState?.currency }}{{
                        services_group?.qty ? Number(
                          services_group?.price / services_group?.qty
                        ).toFixed(2) : services_group?.price || 0
                      }}
                      / service
                    </h5>
                  </div>
                  <div class="td-col-head">
                    <div>
                      <v-text-field class="details-input" density="comfortable" color="#002478"
                        v-model="services_group.qty" label="" variant="outlined"></v-text-field>
                    </div>
                  </div>
                  <div class="td-col-head">
                    <div>
                      <v-text-field class="details-input" density="comfortable" color="#002478" label=""
                        variant="outlined" v-model="services_group.price"></v-text-field>
                    </div>
                  </div>
                </div>
                <div @click="modalOpenHandler(indexGroup)" v-if="packageInfo.service_group.length"
                  class="service-list width">
                  <v-icon size="20">mdi-plus-circle-outline</v-icon>
                  <p>
                    Add service
                  </p>
                </div>
              </div>
              <div @click="addServiceGroupItem(packageInfo?.service_group?.length - 1)" v-if="packageInfo.service_group[packageInfo.service_group.length - 1]
                ?.service.length || !packageInfo.service_group.length" class="service-list">
                <v-icon size="20">mdi-plus-circle-outline</v-icon>
                <p>
                  Add service Group
                </p>
              </div>
              <div class="total-price-list">
                <p>
                  Total Price : <br />
                  <span>{{ businessState?.currency }}{{ totalPrice }}.00</span> / Month
                </p>
              </div>
            </div>
          </v-card>
        </div>
        <div class="content-container">
          <div class="info-left">
            <h5>Package Settings</h5>
            <p>If there are any rules or settings attached to your package it's a good place to mention them.</p>
          </div>
          <v-card class="input-card">
            <div class="package-setting">
              <h2 class="blue-font">Service price for payroll comission</h2>
              <v-radio-group inline v-model.number="packageInfo.price_for_payroll">
                <v-radio label="Regular Price" :value="1"></v-radio>
                <v-radio label="Discount Price" :value="2"></v-radio>
              </v-radio-group>
              <h2 class="blue-font mt-8">Single or Multi-session</h2>
              <v-radio-group inline v-model.number="packageInfo.session">
                <v-radio label="Single Session" :value="0"></v-radio>
                <v-radio label="Multi - Session" :value="1"></v-radio>
              </v-radio-group>
              <h2 class="blue-font mt-8 mb-4">Service Expiration</h2>
              <div class="w-50">
                <v-select class="select-input" density="comfortable" label="Service Expire" color="#002478"
                  :items="serviceExpireTimeItems" variant="outlined" item-title="title" item-value="value"
                  v-model.number="packageInfo.service_expiration"></v-select>
              </div>
              <h2 class="blue-font mt-8">Tax</h2>
              <v-switch v-model.number="packageInfo.tax" :false-value="0" :true-value="1" hide-details inset
                color="#00be70" value="#00be70" class="custom-switch">
                <template v-slot:label>
                  <p class="input__label" style="font-size: var(--font-size-small) !important;">Charge Service Tax</p>
                </template>
              </v-switch>
              <div>
                <div class="mtInput" style="height: 200px; padding-bottom: 50px;margin:1rem">
                  <QuillEditor ref="myQuillEditor" :options="globalOptions" @blur="changeAboutText" />
                </div>
              </div>
            </div>
            <!-- <div class="flex-1-1">
              <v-select
                class="select-input mb-3"
                density="comfortable"
                label="Session"
                color="#002478"
                :items="['Single', 'Multiple']"
                variant="outlined"
                v-model="packageInfo.session"
              ></v-select>
            </div> -->
          </v-card>
        </div>
      </div>
      <v-btn class="btn-containined save-btn">
        <span class="btn-contained-text"> Save </span>
      </v-btn>
    </div>
    <StickyBottom />
    <template v-if="store.isOpen">
      <ServiceModal v-if="packageInfo.service_group.length" @getSelectedServicesEmit="getSelectedServicesEmit"
        :existedServices="existedServicesValue" />
    </template>
    <ToastModal />
  </v-form>
</template>

<script setup>
import Header from "@/components/reusable/header.vue";
import MobileHeader from "@/components/reusable/mobile-header.vue";
import StickyBottom from "@/components/reusable/sticky-bottom.vue";
import ToastModal from "@/components/toast-modal";
import ServiceModal from "@/modals/serviceModal";
import { QuillEditor } from "@vueup/vue-quill";
import "@vueup/vue-quill/dist/vue-quill.snow.css";
import { useToasterStore } from "@/store/toaster";
import { useServiceStore } from "@/store/service";

definePageMeta({ layout: false });
useHead({ title: "Settings/Package/Add Package" });

const toasterStore = useToasterStore();
const { $router } = useNuxtApp();
const { createPackage } = usePackage();
const store = useServiceStore();
const businessState = ref('');
const myQuillEditor = ref();
const addServiceIndex = ref(0);
const isSubmitting = ref(false);
const packageInfo = ref({
  name: "",
  service_expiration: 0,
  price: 0,
  price_for_payroll: 1,
  status: "1",
  session: 0,
  tax: 0,
  service_group: [],
  description: ''
});
const serviceExpireTimeItems = ref([
  { title: "Never", value: 0 },
  { title: "After 1 month", value: 1 },
  { title: "After 2 month", value: 2 },
  { title: "After 3 month", value: 3 },
  { title: "After 4 month", value: 4 },
  { title: "After 5 month", value: 5 },
  { title: "After 6 month", value: 6 },
  { title: "After 7 month", value: 7 },
  { title: "After 8 month", value: 8 },
  { title: "After 9 month", value: 9 },
  { title: "After 10 month", value: 10 },
  { title: "After 11 month", value: 11 },
  { title: "After 12 month", value: 12 },
]);
const globalOptions = {
  modules: {
    toolbar: [
      "bold",
      "italic",
      "underline",
      { header: [1, 2, 3, 4, 5, 6, false] },
      { list: "ordered" },
      { list: "bullet" },
      { size: ["small", false, "large", "huge"] },
      { font: [] },
      { color: [] },
      { background: [] },
    ],
  },
  contentType: "text",
  placeholder: "Write Details and Terms & Conditions here...",
  theme: "snow",
};

const existedServicesValue = computed(() => packageInfo.value.service_group?.[addServiceIndex.value]?.services);

const addServiceGroupItem = (indexGroup) => {
  const newServiceGroupItem = {
    qty: "",
    price: "",
    service: [],
    names: [],
    services: [],
  };
  packageInfo.value.service_group.splice(indexGroup + 1, 0, newServiceGroupItem);
};

const deleteServiceItem = (indexGroup, index, deleteId) => {
  const { service_group } = packageInfo.value;

  // Remove the name from the specified index
  service_group[indexGroup].names.splice(index, 1);

  // If names array is empty, remove the entire service_group
  if (!service_group[indexGroup].names.length) {
    service_group.splice(indexGroup, 1);
    return;
  }

  // Filter out the services with the same id as the deleted name
  service_group[indexGroup].services.forEach((items) => {
    items.services = items.services.filter(
      (service) => service.id !== deleteId
    );
  });

  // Update the service property to contain only the ids of the remaining services
  service_group[indexGroup].service = service_group[
    indexGroup
  ].services.flatMap((items) => items.services.map((ser) => ser.id));
};

const modalOpenHandler = (indexGroup) => {
  addServiceIndex.value = indexGroup;
  store.open();
};

const getSelectedServicesEmit = (data, servicesIds) => {
  let itemData = data.flatMap((item) => item.services);
  let serviceGroup = packageInfo.value.service_group;
  if (serviceGroup[addServiceIndex.value]) {
    serviceGroup[addServiceIndex.value].names = itemData.map((item) => ({
      name: item.name,
      id: item.id,
    }));
    serviceGroup[addServiceIndex.value].service = itemData.map((item) => item.id);
    serviceGroup[addServiceIndex.value].price = itemData
      .flatMap((service) => service.price_options)
      .sort((a, b) => a.price - b.price)[0].price;
    serviceGroup[addServiceIndex.value].qty = serviceGroup[addServiceIndex.value].qty || "1";
    serviceGroup[addServiceIndex.value].services = data;
  }
};

const totalPrice = computed(() => packageInfo.value.service_group.reduce((accumulator, item) => accumulator + parseFloat(item.price || 0), 0));

const changeAboutText = (data) => {
  const finalHtml = data.value.querySelector(".ql-editor").innerHTML;
  packageInfo.value.description = finalHtml;
};

const onSubmitHandler = async () => {
  isSubmitting.value = !isSubmitting.value;
  if (!packageInfo.value.name) {
    toasterStore.error({ text: "Please Correct All Form Errors" });
    isSubmitting.value = !isSubmitting.value;
    return;
  }
  let isAllValid = false;
  packageInfo.value.service_group.forEach(e => {
    if (!/^-?\d+$/.test(e.price) || !/^-?\d+$/.test(e.qty)) {
      isAllValid = true;
    }
  });
  if (isAllValid) {
    toasterStore.error({ text: "Service group qty or price in not valid" });
    isSubmitting.value = !isSubmitting.value;
    return;
  }
  const { status } = await createPackage({
    ...packageInfo.value,
    price: totalPrice.value,
  });
  if (status) {
    toasterStore.success({ text: "Package Created Successfully" });
    $router.back();
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
  }
  isSubmitting.value = !isSubmitting.value;
};

onBeforeMount(() => {
  const currency = localStorage.getItem("business");
  businessState.value = JSON.parse(currency || {});
})
</script>

<style scoped>
:deep(.custom-switch .v-input__control) {
  grid-area: auto;
}

:deep(.v-radio) {
  font-size: 1.6rem;
}

.input__label {
  color: var(--blue-font) !important;
}

:deep(.custom-switch .v-switch__thumb) {
  color: white !important;
}

@media (max-width: 950px) {
  .card-container {
    height: calc(100vh - 9rem) !important;
  }

  .bottom-sticky-btn-container {
    display: none !important;
  }

  .table-container__ {
    display: grid !important;
    grid-template-columns: 2.5fr 1.5fr 1.5fr 1.5fr !important;
    column-gap: 0 !important;
  }

  :deep(.v-text-field .v-field--active input) {
    padding: 0 0.8rem !important;
  }
}
</style>
<style scoped src="../../../client/add-client/add-client.css" />
<style scoped src="./add-package.css" />