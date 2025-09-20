<template>
  <v-form class="main" @submit.prevent="onSubmitHandler">
    <div v-if="isLoading">
      <div class="loader-container">
        <v-progress-circular color="#002478" indeterminate />
      </div>
    </div>
    <div v-else>
      <Header fromPage="Setting" title="Membership" subtitle="Edit Membership" btnBorder="Delete" btnContained="Save"
        toPage="/setting/membership/manage-membership" centerPage="/setting/membership" btnContainedType="sumbit"
        :crossIcon="true" :headerBtnContain="true" @onSomeDeleteHandler="onSomeDeleteHandler"
        :isSubmitting="isSubmitting" :isDeleting="isDeleting" />
      <MobileHeader title="Edit Membership" fromPage="/setting/membership/manage-membership" blank=" " />
      <div class="card-container">
        <div class="card-main">
          <div class="content-container">
            <div class="info-left">
              <h5>Edit Membership</h5>
              <p>
                Edit the service group, Quantity and group price included in the membership.
              </p>
            </div>
            <v-card class="input-card">
              <div class="input-container mtInput">
                <v-text-field class="details-input" density="comfortable" color="#002478" v-model="membershipInfo.name"
                  label="Membership Plan Name" variant="outlined"
                  :rules="[(v) => !!v || 'Membership Name is required!']" />
                <v-select class="select-input" density="comfortable" label="Service Expire" color="#002478"
                  :items="billingPeriodItems" variant="outlined"
                  v-model.number="membershipInfo.billing_period"></v-select>
              </div>
              <div class="table-container table-container__">
                <div class="td-col-head flex-1-4">
                  <h5>Service Group</h5>
                </div>
                <div class="td-col-head">
                  <h5>Discount Price</h5>
                </div>
                <div class="td-col-head">
                  <h5>Quantity</h5>
                </div>
                <div class="td-col-head">
                  <h5>Group Price</h5>
                </div>
              </div>
              <div>
                <div v-for="(services_group, indexGroup) in membershipInfo?.service_group" :key="indexGroup" class="table-container-row-">
                  <div class="table-container table-container__">
                    <div class="flex-1">
                      <div v-for="(name, index) in services_group?.names" :key="index" class="td-col-head 
                      service-group
                      flex-1-4">
                        <div class="service-container">
                          <p v-if="index === 0">
                            {{ name.name }}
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
                          services_group?.qty ? Number(services_group?.price / services_group?.qty).toFixed(2) : services_group?.price || 0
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
                  <div @click="modalOpenHandler(indexGroup)" v-if="membershipInfo.service_group.length"
                    class="service-list width">
                    <v-icon size="20">mdi-plus-circle-outline</v-icon>
                    <p>Add service</p>
                  </div>
                </div>
                <div @click="addServiceGroupItem(membershipInfo?.service_group?.length - 1)" v-if="membershipInfo.service_group[membershipInfo.service_group.length - 1]?.service.length || !membershipInfo.service_group.length" class="service-list">
                  <v-icon size="20">mdi-plus-circle-outline</v-icon>
                  <p>Add service Group</p>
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
              <h5>Additional Settings</h5>
              <p>
                If there are any rules or settings attached to your membership it's a good place to mention them.
              </p>
            </div>
            <v-card class="input-card">
              <div class="service-box">
                <div class="flex-1-1">
                  <h3 class="sub-service-price-text">
                    Service price for payroll comission
                  </h3>
                  <v-radio-group v-model.number="membershipInfo.price_for_payroll">
                    <v-radio label="Regular Price" :value="1" />
                    <v-radio label="Discount Price" :value="2" />
                  </v-radio-group>
                </div>
                <div class="flex-1-1">
                  <v-select class="select-input mb-3" density="comfortable" label="Service Expire" color="#002478"
                    :items="serviceExpireTimeItems" variant="outlined"
                    v-model.number="membershipInfo.service_expiration_time" />
                  <v-switch v-model.number="membershipInfo.charce_service_tax" hide-details inset color="#00be70"
                    value="#00be70" :true-value="1" :false-value="0" class="service-switch custom-switch">
                    <template v-slot:label>
                      <p class="input__label" style="font-size: var(--font-size-small) !important;">Charge Service Tax
                      </p>
                    </template>
                  </v-switch>
                </div>
              </div>
              <div class="v-divider my-4" />
              <div class="additional-service">
                <div class="flex-1-1">
                  <v-switch hide-details inset color="#00be70" value="#00be70" class="custom-switch"
                    v-model.number="membershipInfo.discount_service" :true-value="1" :false-value="0"
                    @change="membershipInfo.discount_percentage_service = 0">
                    <template v-slot:label>
                      <p class="input__label" style="font-size: var(--font-size-small) !important;">
                        Additional services get a discount
                      </p>
                    </template>
                  </v-switch>
                </div>
                <div class="flex-1-1">
                  <div v-if="membershipInfo.discount_service === 1">
                    <v-text-field class="select-input mb-3" density="comfortable" label="Service Discount"
                      color="#002478" v-model="membershipInfo.discount_percentage_service" variant="outlined"
                      type="number" />
                  </div>
                </div>
              </div>

              <div class="additional-service">
                <div class="flex-1-1">
                  <v-switch hide-details inset color="#00be70" value="#00be70" class="custom-switch"
                    v-model.number="membershipInfo.discount_product" :true-value="1" :false-value="0"
                    @change="membershipInfo.discount_percentage_for_product = 0">
                    <template v-slot:label>
                      <p class="input__label" style="font-size: var(--font-size-small) !important;">Enable discount for product</p>
                    </template>
                  </v-switch>
                </div>
                <div class="flex-1-1">
                  <div v-if="membershipInfo.discount_product === 1">
                    <v-text-field class="select-input mb-3" density="comfortable" label="Product Discount"
                      color="#002478" v-model="membershipInfo.discount_percentage_for_product" variant="outlined"
                      type="number" />
                  </div>
                </div>
              </div>
            </v-card>
          </div>
          <v-btn class="btn-containined save-btn" @click="onSubmitHandler">
            <span class="btn-contained-text"> Save </span>
          </v-btn>
        </div>
      </div>
      <StickyBottom />
      <template v-if="store.isOpen">
        <ServiceModal @getSelectedServicesEmit="getSelectedServicesEmit" :existedServices="existedServicesValue"
          v-if="categoryWithServices.length > 0" />
      </template>
      <ToastModal />
    </div>
  </v-form>
</template>

<script setup>
import ToastModal from "@/components/toast-modal";
import ServiceModal from "@/modals/serviceModal";
import Header from "@/components/reusable/header.vue";
import MobileHeader from "@/components/reusable/mobile-header.vue";
import StickyBottom from "@/components/reusable/sticky-bottom.vue";
import moment from "moment";
import { useToasterStore } from "@/store/toaster";
import { useServiceStore } from "@/store/service";

useHead({ title: "Settings/Membership/Edit Membership" });
definePageMeta({ layout: false });

const currentDate = moment();
const toasterStore = useToasterStore();
const { getMembershipList, updateMembership, deleteMembership } = useMembership();
const { getServiceCategoryWithServices } = useService();
const { $router } = useNuxtApp();
const store = useServiceStore();
const route = useRoute();

const businessState = ref('');
const isLoading = ref(false);
const isSubmitting = ref(false);
const isDeleting = ref(false);
const addServiceIndex = ref(0);
const categoryWithServices = ref([]);
const membershipInfo = ref({
  name: "",
  billing_period: 1,
  price: 0,
  charce_service_tax: 0,
  service_expiration_time: 0,
  discount_percentage_service: 0,
  discount_service: 0,
  price_for_payroll: 2,
  discount_product: 0,
  discount_percentage_for_product: 0,
  terms_and_condition: "",
  status: "1",
  service_group: [],
});
const billingPeriodItems = ref([
  { title: "Every Month", value: 1 },
  { title: "Every 12 Month", value: 2 },
]);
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

const existedServicesValue = computed(() => membershipInfo.value.service_group?.[addServiceIndex.value]?.services);

const totalPrice = computed(() => membershipInfo.value.service_group.reduce((accumulator, item) => accumulator + parseFloat(item.price || 0), 0));

const getFilterData = (data) =>
  categoryWithServices.value
    .map((brand) => ({
      ...brand,
      services: brand.services.filter((service) =>
        data.some((item) => item.category_id === service.category_id && item.id === service.id)),
    }))
    .filter((brand) => brand.services.length > 0);

const getSelectedServicesEmit = (data, servicesIds) => {
  let itemData = data.flatMap((item) => item.services);
  let serviceGroup = membershipInfo.value.service_group;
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

const addServiceGroupItem = (indexGroup) => {
  const newServiceGroupItem = {
    qty: "",
    price: "",
    service: [],
    names: [],
    services: [],
  };
  membershipInfo.value.service_group.splice(indexGroup + 1, 0, newServiceGroupItem);
};

const deleteServiceItem = (indexGroup, index, deleteId) => {
  const { service_group } = membershipInfo.value;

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

const onSubmitHandler = async () => {
  isSubmitting.value = !isSubmitting.value;
  if (!membershipInfo.value.name) {
    toasterStore.error({ text: "Please Correct All Form Errors" });
    isSubmitting.value = !isSubmitting.value;
    return;
  }

  if (!membershipInfo.value.service_group.length) {
    toasterStore.error({ text: "At Least Select One Service Group" });
    isSubmitting.value = !isSubmitting.value;
    return;
  }

  let isAllValid = false;
  membershipInfo.value.service_group.forEach(e => {
    if (!/^-?\d+$/.test(e.price) || !/^-?\d+$/.test(e.qty)) {
      isAllValid = true;
    }
  });
  if (isAllValid) {
    toasterStore.error({ text: "Service group qty or price in not valid" });
    isSubmitting.value = !isSubmitting.value;
    return;
  }

  const { status } = await updateMembership({
    ...membershipInfo.value,
    price: totalPrice.value,
    service_group: membershipInfo.value.service_group.map((item) => ({
      ...item,
      service_expiration_time:
        membershipInfo.value.service_expiration_time === 0
          ? currentDate.format("YYYY-MM-DD")
          : moment(currentDate)
            .add(membershipInfo.value.service_expiration_time, "months")
            .format("YYYY-MM-DD"),
    })),
    membership_id: membershipInfo.value.id,
  });
  if (status) {
    toasterStore.success({ text: "Membership Updated Successfully" });
    $router.back();
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
  }
  isSubmitting.value = !isSubmitting.value;
};

const onSomeDeleteHandler = async () => {
  if (isPermissionGrantHandler('delete_membership')) {
    toasterStore.error({ text: "you don't have enough permission" });
    return;
  }
  isDeleting.value = !isDeleting.value;
  const { status } = await deleteMembership(membershipInfo.value.id);
  if (status) {
    toasterStore.success({ text: "Membership Deleted Successfully" });
    $router.back();
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
  }
  isDeleting.value = !isDeleting.value;
};

onBeforeMount(async () => {
  const currency = localStorage.getItem("business")
  businessState.value = JSON.parse(currency || {})
  isLoading.value = !isLoading.value;
  const { data } = await getMembershipList();
  const { data: resServices } = await getServiceCategoryWithServices();
  categoryWithServices.value = resServices;
  const updatedData = Object.assign({}, data[route.params.id], {
    service_group: data[route.params.id]?.groups?.map(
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
    billing_period: +data[route.params.id].billing_period,
    charce_service_tax: +data[route.params.id].charce_service_tax,
    service_expiration_time: +data[route.params.id].service_expiration_time,
    price_for_payroll: +data[route.params.id].price_for_payroll,
    discount_service: +data[route.params.id].discount_service,
    discount_product: +data[route.params.id].discount_product,
    terms_and_condition: +data[route.params.id].terms_and_condition,
  });
  delete updatedData.groups;
  membershipInfo.value = updatedData;
  isLoading.value = !isLoading.value;
});
</script>

<style scoped src="../../../client/add-client/add-client.css" />
<style scoped src="../../package/add-package/add-package.css" />
<style scoped src="../add-membership/add-membership.css" />
<style scoped>
:deep(.v-table__wrapper) {
  height: fit-content;
}

:deep(.custom-switch .v-input__control) {
  grid-area: auto;
}

:deep(.v-radio) {
  font-size: 1.6rem;
}

.service_groups_ {
  padding: .6rem 0;
}

.total-price-list p {
  color: var(--black-text-color);
  font-size: var(--font-size-small);
  font-weight: var(--font-weight-bold);
}

:deep(.v-radio-group .v-selection-control .v-label),
:deep(.v-switch .v-label) {
  color: var(--black-text-color);
}

.input__label {
  color: var(--primary-color) !important;
}

.td-col-head p {
  color: var(--black-text-color);
  font-weight: var(--font-weight-medium);
}

.td-col-head h5,
.td-col-head p {
  font-size: var(--font-size-medium);
}

:deep(.custom-switch .v-switch__thumb) {
  color: white !important;
}

@media (max-width: 950px) {
  .table-container__ {
    -moz-column-gap: 0 !important;
    column-gap: 0 !important;
    display: grid !important;
    grid-template-columns: 2.5fr 1.5fr 1.5fr 1.5fr !important;
  }

  .card-container {
    height: calc(100vh - 9rem);
  }

  .td-col-head h5 {
    font-size: 10px;
  }

  .td-col-head p,
  .total-price-list p {
    font-size: 12px
  }
}
</style>