<template>
  <v-form class="main" @submit.prevent="onSubmitHandler">
    <div v-if="loading">
      <div class="loader-container">
        <v-progress-circular color="#002478" indeterminate />
      </div>
    </div>
    <div v-else>
      <Header fromPage="Setting" title="Packages" subtitle="Edit Package" btnContained="Update" btnBorder="Delete"
        toPage="/setting/package/manage-package" btnContainedType="sumbit" @onSomeDeleteHandler="onSomeDeleteHandler"
        :isSubmitting="isSubmitting" :isDeleting="isDeleting" :crossIcon="true" :headerBtnContain="true"
        centerPage="/setting/package" />
      <MobileHeader title="Edit Package" fromPage="/setting/package/manage-package" blank=" " />
      <div class="card-container">
        <div class="card-main">
          <div class="content-container">
            <div class="info-left">
              <h5>Edit Package</h5>
              <p>Edit the service group, Quantity and group price included in the package.</p>
            </div>
            <v-card class="input-card">
              <div class="input-container w-50 mtInput">
                <v-text-field class="details-input" density="comfortable" color="#002478" v-model="packageInfo.name"
                  label="Package Name" variant="outlined"
                  :rules="[(v) => !!v || 'Package Name is required!']" />
              </div>
              <div class="table-container table-container__ mt-1-5">
                <div class="td-col-head ta-c">
                  <h5>Service Group</h5>
                </div>
                <div class="td-col-head ta-c">
                  <h5>Discount Price</h5>
                </div>
                <div class="td-col-head ta-c">
                  <h5>Quantity</h5>
                </div>
                <div class="td-col-head ta-c">
                  <h5>Group Price</h5>
                </div>
              </div>
              <div>
                <div v-for="(services_group, indexGroup) in packageInfo?.service_group" :key="indexGroup" class="table-container-row-">
                  <div class="table-container table-container__">
                    <div class="flex-1">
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
                            @click="deleteServiceItem(indexGroup, index, name.id)" />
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
                          v-model="services_group.qty" label="" variant="outlined" />
                      </div>
                    </div>
                    <div class="td-col-head">
                      <div>
                        <v-text-field class="details-input" density="comfortable" color="#002478" label=""
                          variant="outlined" v-model="services_group.price" />
                      </div>
                    </div>
                  </div>
                  <div @click="modalOpenHandler(indexGroup)" v-if="packageInfo.service_group.length"
                    class="service-list width">
                    <v-icon size="20">mdi-plus-circle-outline</v-icon>
                    <p>Add servi</p>
                  </div>
                </div>
                <div @click="addServiceGroupItem(packageInfo?.service_group?.length - 1)" v-if="packageInfo.service_group[packageInfo.service_group.length - 1]?.service.length || !packageInfo.service_group.length" class="service-list">
                  <v-icon size="20">mdi-plus-circle-outline</v-icon>
                  <p>Add service Group</p>
                </div>
                <div class="total-price-list">
                  <p>
                    Total Price : <br />
                    <span> {{ businessState?.currency }}{{ totalPrice }}.00</span> / Month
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
            <v-card class="input-card d-flex">
              <div class="package-setting">
                <h2 class="blue-font">Service price for payroll comission</h2>
                <v-radio-group inline v-model.number="packageInfo.price_for_payroll">
                  <v-radio label="Regular Price" :value="1" />
                  <v-radio label="Discount Price" :value="2" />
                </v-radio-group>

                <h2 class="blue-font mt-8">Single or Multi-session</h2>
                <v-radio-group inline v-model.number="packageInfo.session">
                  <v-radio label="Single Session" :value="0" />
                  <v-radio label="Multi - Session" :value="1" />
                </v-radio-group>
                <h2 class="blue-font mt-8 mb-4">Service Expiration</h2>
                <div>
                  <v-select class="select-input" density="comfortable" label="Service Expire" color="#002478"
                    :items="serviceExpireTimeItems" variant="outlined" item-title="title" item-value="value"
                    v-model.number="packageInfo.service_expiration" />
                </div>
                <v-switch v-model.number="packageInfo.tax" :false-value="0" :true-value="1" hide-details inset
                  color="#00be70" value="#00be70" class="custom-switch">
                  <template v-slot:label class="tax">
                    <p class="input__label" style="font-size: var(--font-size-small) !important;">Charge Service Tax</p>
                  </template>
                </v-switch>
              </div>
            </v-card>
          </div>
        </div>
        <v-btn class="btn-containined save-btn">
          <span class="btn-contained-text"> Save </span>
        </v-btn>
      </div>
      <StickyBottom />
      <template v-if="store.isOpen">
        <ServiceModal @getSelectedServicesEmit="getSelectedServicesEmit" :existedServices="existedServicesValue" />
      </template>
      <ToastModal />
    </div>
  </v-form>
</template>

<script setup>
import { useToasterStore } from "@/store/toaster";
import ToastModal from "@/components/toast-modal";
import ServiceModal from "@/modals/serviceModal";
import { useServiceStore } from "@/store/service";
import Header from "@/components/reusable/header.vue";
import MobileHeader from "@/components/reusable/mobile-header.vue";
import StickyBottom from "@/components/reusable/sticky-bottom.vue";

useHead({ title: "Settings/Package/Edit Package" });
definePageMeta({ layout: false });

const toasterStore = useToasterStore();
const { $router } = useNuxtApp();
const route = useRoute();
const { getPackageList, updatePackage, deletePackage } = usePackage();
const { getServiceCategoryWithServices } = useService();
const store = useServiceStore();

const businessState = ref('');
const addServiceIndex = ref(0);
const isSubmitting = ref(false);
const loading = ref(false);
const isDeleting = ref(false);
const categoryWithServices = ref([]);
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

const existedServicesValue = computed(() => packageInfo.value.service_group?.[addServiceIndex.value]?.services);
const totalPrice = computed(() => packageInfo.value.service_group.reduce((accumulator, item) => accumulator + parseFloat(item.price || 0), 0));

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

const getFilterData = (data) =>
  categoryWithServices.value
    .map((brand) => ({
      ...brand,
      services: brand.services.filter((service) =>
        data.some(
          (item) =>
            item.category_id === service.category_id && item.id === service.id
        )
      ),
    }))
    .filter((brand) => brand.services.length > 0);

const getSelectedServicesEmit = (data) => {
  let itemData = data.flatMap((item) => item.services);
  let serviceGroup = packageInfo.value.service_group;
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

  const { status } = await updatePackage({
    ...packageInfo.value,
    price: totalPrice.value,
    package_id: packageInfo.value.id,
  });

  if (status) {
    toasterStore.success({ text: "Package Updated Successfully" });
    $router.back();
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
  }
  isSubmitting.value = !isSubmitting.value;
};

const onSomeDeleteHandler = async () => {
  if (isPermissionGrantHandler('delete_package')) {
    toasterStore.error({ text: "you don't have enough permission" });
    return;
  }
  isDeleting.value = !isDeleting.value;
  const { status } = await deletePackage(packageInfo.value.id);
  if (status) {
    toasterStore.success({ text: "Package Deleted Successfully" });
    $router.back();
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
  }
  isDeleting.value = !isDeleting.value;
};

onBeforeMount(async () => {
  const currency = localStorage.getItem("business")
  businessState.value = JSON.parse(currency || {})
  loading.value = !loading.value;
  const { data } = await getPackageList();
  const { data: resServices } = await getServiceCategoryWithServices();
  categoryWithServices.value = resServices;
  const updatedData = Object.assign({}, data[route.params.indexId], {
    service_group: data[route.params.indexId].groups.map(
      ({ group_services, ...item }) => ({
        ...item,
        names: group_services.map((nam) => ({
          name: nam.name,
          id: nam.id,
        })),
        service: group_services.map(({ id }) => id),
        services: getFilterData(group_services),
      })
    ),
  });
  delete updatedData.groups;
  packageInfo.value = {
    ...updatedData,
    session: +updatedData.session,
    service_expiration: +updatedData.service_expiration,
    price_for_payroll: +updatedData.price_for_payroll,
    tax: +updatedData.tax,
    description: +updatedData.description
  };
  loading.value = !loading.value;
});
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
<style scoped src="../add-package/add-package.css" />