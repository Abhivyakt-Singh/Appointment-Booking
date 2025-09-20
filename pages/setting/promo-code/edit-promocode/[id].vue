<template>
  <div class="loader-container" v-if="isLoading">
    <v-progress-circular color="purple" indeterminate />
  </div>
  <v-form class="main" @submit.prevent="onSubmitHandler" v-else>
    <Header fromPage="Setting" title="Promo Code" subtitle="Edit Promo Code" btnContained="Update"
      toPage="/setting/promo-code" centerPage="/setting/promo-code" btnContainedType="sumbit"
      :isSubmitting="isSubmitting" :crossIcon="true" :headerBtnContain="true" blank=" " />
    <MobileHeader title="Edit Promo Code" fromPage="/setting/promo-code" blank=" " />
    <div class="card-container">
      <div class="card-main">
        <div class="content-container">
          <div class="info-left none">
            <h5>Promo Code</h5>
          </div>
          <v-card class="input-card">
            <div class="input-container">
              <div>
                <v-text-field class="details-input mb-4" density="comfortable" color="#002478" label="Promo Code"
                  v-model="promoCodeInfo.name" :rules="[(v) => !!v || 'Promocode is required!']" variant="outlined" />
                <p>
                  Promo codes can use both letters and numbers e.g SUMMER2024
                </p>
              </div>
              <v-text-field class="details-input hide-mobile" density="comfortable" color="#002478" label="Brand Name"
                variant="outlined" />
            </div>
          </v-card>
        </div>
        <div class="content-container">
          <div class="info-left">
            <h5>Discount Details</h5>
          </div>
          <v-card class="input-card">
            <div class="input-container">
              <div class="flex-grow-1">
                <v-select class="details-input" density="comfortable" :items="[
                  { title: 'Percentage', value: 1 },
                  { title: 'Fixed', value: 2 },
                ]" label="Discount Type" color="#002478" variant="outlined" v-model="promoCodeInfo.discount_type" />
              </div>
              <div class="flex-grow-1 d-flex align-center">
                <v-text-field v-if="promoCodeInfo.discount_type === 2" :prefix="dynamicCurrency.currency"
                  class="details-input" density="comfortable" color="#002478"
                  :label="`Discount Amount ${dynamicCurrency.currency}`" variant="outlined"
                  v-model.number="promoCodeInfo.discount_amount" />
                <v-text-field v-else :suffix="'%'" class="details-input" density="comfortable" color="#002478"
                  label="Discount Amount (%)" variant="outlined" v-model.number="promoCodeInfo.discount_amount" />
              </div>
            </div>
            <div class="input-container switch">
              <v-switch label="Charge Tax" inset v-model.number="promoCodeInfo.service_tax" :true-value="1"
                :false-value="0" />
            </div>
          </v-card>
        </div>
        <div class="content-container">
          <div class="info-left">
            <h5>Usage</h5>
          </div>
          <v-card class="input-card">
            <div class="input-container">
              <div class="flex-grow-1 mb-4">
                <v-text-field type="number" class="details-input" density="comfortable" color="#002478"
                  placeholder="Leave empty for no limit" variant="outlined" label="Maximum per customer usage"
                  v-model="promoCodeInfo.maximum_per_customer" />
              </div>
              <div class="flex-grow-1 mb-4">
                <v-text-field type="number" class="details-input" density="comfortable" color="#002478"
                  label="Maximum total usage" placeholder="Leave empty for no limit" variant="outlined"
                  v-model="promoCodeInfo.maximum_total_usage" />
              </div>
            </div>
            <div class="input-container">
              <div class="flex-grow-1 w-50 mb-4">
                <div class="d-flex align-center mb-1">
                  <v-text-field type="number" :prefix="dynamicCurrency.currency" class="details-input"
                    density="comfortable" color="#002478" placeholder=" Leave empty for no limit" variant="outlined"
                    label="Minimum Spend" v-model="promoCodeInfo.minimum_spend" />
                </div>
                <p>
                  Promo can only be applied when appointment is at least this
                  amount.
                </p>
              </div>
              <div class="flex-grow-1 w-50 mb-4">
                <div class="d-flex align-center mb-1">
                  <v-text-field type="number" :prefix="dynamicCurrency.currency" class="details-input"
                    density="comfortable" color="#002478" placeholder="Leave empty for no limit" variant="outlined"
                    label="Maximum total discount amount" v-model.number="promoCodeInfo.maximum_total_discount" />
                </div>
                <p>Promo will stop once this amount has been reached (optional field).</p>
              </div>
            </div>
          </v-card>
        </div>
        <div class="content-container">
          <div class="info-left none">
            <h5>Applies to</h5>
          </div>
          <v-card class="input-card">
            <div class="d-flex align-center justify-space-between mb-12">
              <h2 class=" font-color font-weight-bold">
                Selected Services
                ({{ selectedServices.flatMap((item) => item.services).length }})
              </h2>
              <div class="borderd-btn" @click="serviceStore.open">
                <v-icon>mdi-pencil</v-icon> <span>Manage Service</span>
              </div>
            </div>
            <div class="d-flex align-center justify-space-between mb-2">
              <h2 class="font-color font-weight-bold">
                Selected Staff ({{ selectedStaffs?.length }})
              </h2>
              <div class="borderd-btn" @click="staffStore.open">
                <v-icon>mdi-pencil</v-icon> <span>Manage Staff</span>
              </div>
            </div>
          </v-card>
        </div>
        <div class="content-container">
          <div class="info-left">
            <h5>Active Dates</h5>
          </div>
          <v-card class="input-card">
            <h2 class="font-weight-bold font-color mb-8">
              Date range that client can enter code in while booking
            </h2>
            <div class="input-container">
              <v-text-field type="date" class="details-input mb-8" density="comfortable" color="#002478"
                label="Start Date" variant="outlined" v-model="promoCodeInfo.promocode_start_date" />
              <v-text-field type="date" class="details-input mb-8" density="comfortable" color="#002478"
                label="End Date" variant="outlined" v-model="promoCodeInfo.promocode_end_date" />
            </div>
            <h2 class="font-weight-bold font-color mb-8">
              Date range that appointment must be in to be eligible
            </h2>
            <div class="input-container">
              <v-text-field type="date" class="details-input" density="comfortable" color="#002478" label="Start Date"
                variant="outlined" v-model="promoCodeInfo.appointment_eligible_start_date" />
              <v-text-field type="date" class="details-input" density="comfortable" color="#002478" label="End Dates"
                variant="outlined" v-model="promoCodeInfo.appointment_eligible_end_date" />
            </div>
          </v-card>
        </div>
        <div class="content-container">
          <div class="info-left">
            <h5>Status</h5>
          </div>
          <v-card class="input-card">
            <v-switch v-model="promoCodeInfo.status" :label="promoCodeInfo.status === 1 ? 'Active' : 'Inactive'"
              :true-value="1" :false-value="0" inset color="#47c43c" />
          </v-card>
        </div>
      </div>
    </div>
    <!------------------------------Services------------------------------->
    <template v-if="serviceStore.isOpen">
      <ServiceModal @getSelectedServicesEmit="getSelectedServicesEmit" :existedServices="selectedServices" />
    </template>
    <!-----------------------staff--------------------->
    <template v-if="staffStore?.isOpen">
      <StaffModal @getSelectedStaffEmit="getSelectedStaffEmit" :existedStaffs="selectedStaffs" />
    </template>
    <div class="Save hide-desktop">
      <v-btn class="btn-containined" @click="onSubmitHandler">Update</v-btn>
    </div>
    <StickyBottom />
    <ToastModal />
  </v-form>
</template>

<script setup>
import ServiceModal from "@/modals/serviceModal";
import StaffModal from "@/modals/staffModal";
import Header from "@/components/reusable/header.vue";
import MobileHeader from "@/components/reusable/mobile-header.vue";
import ToastModal from "@/components/toast-modal";
import { useServiceStore } from "@/store/service";
import { useStaffStore } from "@/store/staff";
import { useToasterStore } from "@/store/toaster";

const { getStaff } = useStaff();
const serviceStore = useServiceStore();
const staffStore = useStaffStore();
const route = useRoute();
const { $router } = useNuxtApp();
const { showPromoCodeById, updatePromoCode } = usePromoCode();
const { getServiceCategoryWithServices } = useService();
const toasterStore = useToasterStore();
const promoCodeInfo = ref({
  name: "",
  discount_type: 1,
  discount_amount: 0,
  service_tax: 0,
  assigned_service_type: "",
  assigned_staff_type: "",
  maximum_per_customer: 0,
  maximum_total_usage: 0,
  minimum_spend: 0,
  maximum_total_discount: 0,
  promocode_start_date: "",
  promocode_end_date: "",
  appointment_eligible_start_date: "",
  appointment_eligible_end_date: "",
  status: 1,
  assigned_service: [],
  assigned_staff: [],
});
const isLoading = ref(false);
const isSubmitting = ref(false);
const selectedServices = ref([]);
const selectedStaffs = ref([]);
const serviceData = ref([]);
const allStaffData = ref([]);
const dynamicCurrency = ref('')

const getSelectedServicesEmit = (services, serviceIds) => {
  selectedServices.value = services;
};

const getSelectedStaffEmit = (staffs, staffIds) => {
  selectedStaffs.value = staffs;
};

const onSubmitHandler = async () => {
  // Check Dates
  const startDate = new Date(promoCodeInfo.value.promocode_start_date);
  const endDate = new Date(promoCodeInfo.value.promocode_end_date);
  const eligibleStartDate = new Date(promoCodeInfo.value.appointment_eligible_start_date);
  const eligibleEndDate = new Date(promoCodeInfo.value.appointment_eligible_end_date);

  if (endDate <= startDate) {
    toasterStore.error({
      text: "End date must be greater than the start date for the promo code.",
    });
    return;
  }

  if (eligibleEndDate <= eligibleStartDate) {
    toasterStore.error({
      text: "Appointment eligible end date must be greater than the start date.",
    });
    return;
  }

  // Check Total Spending or Number
  if (promoCodeInfo.value.total_spending <= promoCodeInfo.value.minimum_spend) {
    toasterStore.error({
      text: "Total spending must be greater than the minimum spending.",
    });
    return;
  }

  if (promoCodeInfo.value.total_number <= promoCodeInfo.value.maximum_total_usage) {
    toasterStore.error({
      text: "Total number must be greater than the maximum usage limit.",
    });
    return;
  }

  // Determine assigned service type and staff type
  const assigned_service_type = serviceData.value.flatMap(({ services }) => services).length === selectedServices.value.flatMap(({ services }) => services).length ? 1 : 2;

  const assigned_staff_type = allStaffData.value.length === selectedStaffs.value.length ? 1 : 2;

  // Perform API call
  const { status, errors, message } = await updatePromoCode({
    ...promoCodeInfo.value,
    promocode_id: route.params.id,
    assigned_service: selectedServices.value.flatMap(({ services }) => services.map(({ id }) => id)),
    assigned_staff: assigned_staff_type === 1 ? [] : selectedStaffs.value.map((item) => item.id),
    assigned_service_type: assigned_service_type,
    assigned_staff_type: assigned_staff_type,
    promocode_start_date: promoCodeInfo.value.promocode_start_date.replace(/-/g, "/"),
    promocode_end_date: promoCodeInfo.value.promocode_end_date.replace(/-/g, "/"),
    appointment_eligible_start_date: promoCodeInfo.value.appointment_eligible_start_date.replace(/-/g, "/"),
    appointment_eligible_end_date: promoCodeInfo.value.appointment_eligible_end_date.replace(/-/g, "/"),
    status: promoCodeInfo.value.status,
  });

  // Handle API response
  if (status) {
    toasterStore.success({
      text: message,
    });
    $router.back();
  } else {
    toasterStore.error({
      text: errors || "An error occurred while updating the promo code.",
    });
  }

};
const getFilterData = (mainData, data, assignedServiceType) =>
  assignedServiceType === 1
    ? mainData
    : mainData
      .map((brand) => ({
        ...brand,
        services: brand.services.filter((service) =>
          data.some((item) => item.service_id === service.id)
        ),
      }))
      .filter((brand) => brand.services.length > 0);

const getFilterStaff = (mainData, data, assignedStaffType) =>
  assignedStaffType === 1 ?
    mainData :
    mainData.filter((staff) =>
      data.some((item) => item.staff_id === staff.id)
    );

onBeforeMount(async () => {
  isLoading.value = !isLoading.value;

  // Fetch promo code and service data
  const { data } = await showPromoCodeById(route.params.id);
  const { data: servicesCatData } = await getServiceCategoryWithServices();
  const { data: staffsData } = await getStaff();

  // Set promo code and service data
  promoCodeInfo.value = data;
  serviceData.value = servicesCatData;

  // Filter data based on assigned_service_type
  selectedServices.value = getFilterData(
    servicesCatData,
    data.services,
    data.assigned_service_type
  );

  allStaffData.value = staffsData;
  // Set selected staffs
  selectedStaffs.value = getFilterStaff(
    staffsData, data.staffs, data.assigned_staff_type
  );

  const currency = localStorage.getItem("business");
  dynamicCurrency.value = JSON.parse(currency || {});

  isLoading.value = !isLoading.value;
});
</script>

<style scoped src="../../../client/add-client/add-client.css" />
<style scoped src="../add-promocode/add-promocode.css" />