<template>
  <v-form class="main" @submit.prevent="onSubmitHandler">
    <Header fromPage="Setting" title="Promo Code" subtitle="Add New Promo Code" btnContained="Save"
      toPage="/setting/promo-code" centerPage="/setting/promo-code" btnContainedType="sumbit"
      :isSubmitting="isSubmitting" :crossIcon="true" :headerBtnContain="true" />
    <MobileHeader title="Add New Promo Code" fromPage="/setting/promo-code" blank=" " />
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
                  variant="outlined" v-model.trim="promoCodeInfo.name"
                  :rules="[(v) => !!v || 'Promocode is required!']"></v-text-field>
                <p>
                  Promo codes can use both letters and numbers e.g SUMMER2024
                </p>
              </div>
              <v-text-field class="details-input hide-mobile" density="comfortable" color="#002478" label="Brand Name"
                variant="outlined"></v-text-field>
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
                ]" label="Discount Type" color="#002478" variant="outlined"
                  v-model.number="promoCodeInfo.discount_type"></v-select>
              </div>
              <div class="flex-grow-1 d-flex align-center">
                <v-text-field v-if="promoCodeInfo.discount_type === 2" :prefix="dynamicCurrency.currency"
                  class="details-input" density="comfortable" color="#002478"
                  :label="`Discount Amount ${dynamicCurrency.currency}`" variant="outlined"
                  v-model.number="promoCodeInfo.discount_amount"></v-text-field>
                <v-text-field v-else :suffix="'%'" class="details-input" density="comfortable" color="#002478"
                  label="Discount Amount (%)" variant="outlined"
                  v-model.number="promoCodeInfo.discount_amount"></v-text-field>
              </div>
            </div>

            <div class="input-container switch">
              <v-switch label="Charge Tax" inset v-model.number="promoCodeInfo.service_tax" :true-value="1"
                :false-value="0"></v-switch>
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
                <p>Maximum per customer usage</p>
                <v-text-field type="number" class="details-input" density="comfortable" color="#002478"
                  placeholder="Leave empty for no limit" variant="outlined"
                  v-model.number="promoCodeInfo.maximum_per_customer"></v-text-field>
              </div>
              <div class="flex-grow-1 mb-4">
                <p>Maximum total usage</p>
                <v-text-field type="number" class="details-input" density="comfortable" color="#002478"
                  placeholder="Leave empty for no limit" variant="outlined"
                  v-model.number="promoCodeInfo.maximum_total_usage"></v-text-field>
              </div>
            </div>
            <div class="input-container">
              <div class="flex-grow-1 w-50 mb-4">
                <div class="d-flex align-center mb-1">
                  <v-text-field type="number" :prefix="dynamicCurrency.currency" label="Minimum Spend"
                    class="details-input" density="comfortable" color="#002478" placeholder="Leave empty for no limit"
                    variant="outlined" v-model.number="promoCodeInfo.minimum_spend"></v-text-field>
                </div>
                <p>
                  Promo can only be applied when appointment is at least this
                  amount.
                </p>
              </div>
              <div class="flex-grow-1 w-50 mb-4">
                <div class="d-flex align-center mb-1">
                  <v-text-field :prefix="dynamicCurrency.currency" type="number" label="Maximum total discount amount"
                    class="details-input" density="comfortable" color="#002478" placeholder=" Leave empty for no limit"
                    variant="outlined" v-model.number="promoCodeInfo.maximum_total_discount"></v-text-field>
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
              <h2 class="font-color font-weight-bold">
                Selected Services ({{ promoCodeInfo.assigned_service.length }})
              </h2>
              <p class="borderd-btn" @click="serviceStore.open">
                <v-icon>mdi-pencil</v-icon> Manage Service
              </p>
            </div>
            <div class="d-flex align-center justify-space-between mb-2">
              <h2 class="font-color font-weight-bold">
                <!-- Selected Staff ({{ promoCodeInfo.assigned_staff.length }}) -->
                Selected Staff ({{ selectedStaffs.length }})
              </h2>
              <p class="borderd-btn" @click="staffStore.open">
                <v-icon>mdi-pencil</v-icon> Manage Staff
              </p>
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
                label="Start Date" variant="outlined" v-model="promoCodeInfo.promocode_start_date"></v-text-field>
              <v-text-field type="date" class="details-input mb-8" density="comfortable" color="#002478"
                label="End Date" variant="outlined" v-model="promoCodeInfo.promocode_end_date"></v-text-field>
            </div>
            <h2 class="font-weight-bold font-color mb-8">
              Date range that appointment must be in to be eligible
            </h2>
            <div class="input-container">
              <v-text-field type="date" class="details-input" density="comfortable" color="#002478" label="Start Date"
                variant="outlined" v-model="promoCodeInfo.appointment_eligible_start_date"></v-text-field>
              <v-text-field type="date" class="details-input" density="comfortable" color="#002478" label="End Date"
                variant="outlined" v-model="promoCodeInfo.appointment_eligible_end_date"></v-text-field>
            </div>
          </v-card>
        </div>
        <div class="content-container">
          <div class="info-left">
            <h5>Status</h5>
          </div>
          <v-card class="input-card">
            <v-switch v-model="promoCodeInfo.status" :label="promoCodeInfo.status === 1 ? 'Active' : 'Inactive'"
              :true-value="1" :false-value="0" inset color="#47c43c" class=""></v-switch>
          </v-card>
        </div>
      </div>
    </div>
    <!------------------------------Services------------------------------->
    <template v-if="serviceStore.isOpen">
      <ServiceModal @getSelectedServicesEmit="getSelectedServicesEmit" :existedServices="selectedServices"
        @getServicesDataHandler="handleAllServicesEmit" />
    </template>
    <!-----------------------staff--------------------->
    <template v-if="staffStore?.isOpen">
      <StaffModal @getSelectedStaffEmit="getSelectedStaffEmit" :existedStaffs="selectedStaffs"
        @emitAllStaffs="handleAllStaffsEmit" />
    </template>
    <div class="Save hide-desktop">
      <v-btn class="btn-containined" @click="onSubmitHandler">Save</v-btn>
    </div>
    <StickyBottom />
    <ToastModal />
  </v-form>
</template>

<script setup>
import Header from "@/components/reusable/header.vue";
import MobileHeader from "@/components/reusable/mobile-header.vue";
import ServiceModal from "@/modals/serviceModal";
import StaffModal from "@/modals/staffModal";
import ToastModal from "@/components/toast-modal";
import { useServiceStore } from "@/store/service";
import { useStaffStore } from "@/store/staff";
import { useToasterStore } from "@/store/toaster";

definePageMeta({ layout: false });

const serviceStore = useServiceStore();
const staffStore = useStaffStore();
const { $router } = useNuxtApp();
const { createPromoCode } = usePromoCode();
const toasterStore = useToasterStore();

const selectedStaffs = ref([]);
const selectedServices = ref([]);
const allStaffs = ref([]);
const allServices = ref([]);
const dynamicCurrency = ref('');
const promoCodeInfo = ref({
  name: "",
  discount_type: 1,
  discount_amount: 0,
  service_tax: 0,
  assigned_service_type: "",
  assigned_staff_type: "",
  maximum_per_customer: "",
  maximum_total_usage: "",
  minimum_spend: "",
  maximum_total_discount: "",
  promocode_start_date: "",
  promocode_end_date: "",
  appointment_eligible_start_date: "",
  appointment_eligible_end_date: "",
  status: 1,
  assigned_service: [],
  assigned_staff: [],
});

const getSelectedServicesEmit = (services, serviceIds) => {
  promoCodeInfo.value.assigned_service = serviceIds;
  selectedServices.value = services;
};

const handleAllServicesEmit = (serviceList) => {
  allServices.value = serviceList; // Capture emitted allServices
};

const getSelectedStaffEmit = (staffs) => {
  selectedStaffs.value = staffs;
};

const handleAllStaffsEmit = (staffList) => {
  allStaffs.value = staffList; // Capture emitted allStaffs
};

const onSubmitHandler = async () => {
  // Check if name is filled
  if (!promoCodeInfo.value.name) {
    toasterStore.error({ text: "Please fill in all the required fields." });
    return;
  }

  // Check Dates
  const startDate = new Date(promoCodeInfo.value.promocode_start_date);
  const endDate = new Date(promoCodeInfo.value.promocode_end_date);
  const eligibleStartDate = new Date(promoCodeInfo.value.appointment_eligible_start_date);
  const eligibleEndDate = new Date(promoCodeInfo.value.appointment_eligible_end_date);

  if (!startDate || !endDate || endDate <= startDate) {
    toasterStore.error({ text: "End date must be greater than the start date for the promo code." });
    return;
  }

  if (!eligibleStartDate || !eligibleEndDate || eligibleEndDate <= eligibleStartDate) {
    toasterStore.error({ text: "Appointment eligible end date must be greater than the start date." });
    return;
  }

  // Check Spending and Number Validations
  if (
    promoCodeInfo.value.minimum_spend > 0 &&
    promoCodeInfo.value.total_spending <= promoCodeInfo.value.minimum_spend
  ) {
    toasterStore.error({ text: "Total spending must be greater than the minimum spending." });
    return;
  }

  if (promoCodeInfo.value.minimum_number > 0 && promoCodeInfo.value.total_number <= promoCodeInfo.value.minimum_number) {
    toasterStore.error({ text: "Total number must be greater than the minimum number." });
    return;
  }

  // Determine Service and Staff Types
  const assigned_staff_type =
    allStaffs.value.length === selectedStaffs.value.length || selectedStaffs.value.length === 0 ? 1 : 2;

  const assigned_service_type =
    allServices.value.flatMap(({ services }) => services).length ===
      selectedServices.value.flatMap(({ services }) => services).length ||
      promoCodeInfo.value.assigned_service.length === 0 ? 1 : 2;

  // Prepare the payload for the API
  const payload = {
    ...promoCodeInfo.value,
    assigned_service_type,
    assigned_staff_type,
    promocode_start_date: promoCodeInfo.value.promocode_start_date.replace(/-/g, "/"),
    promocode_end_date: promoCodeInfo.value.promocode_end_date.replace(/-/g, "/"),
    appointment_eligible_start_date: promoCodeInfo.value.appointment_eligible_start_date.replace(/-/g, "/"),
    appointment_eligible_end_date: promoCodeInfo.value.appointment_eligible_end_date.replace(/-/g, "/"),
    assigned_staff: assigned_staff_type === 1 ? [] : selectedStaffs.value.map((item) => item.id),
    assigned_service:
      assigned_service_type === 1 ? [] : selectedServices.value.flatMap(({ services }) => services.map(({ id }) => id)),
    status: promoCodeInfo.value.status,
  };

  // Perform the API call
  try {
    const { status, errors, message } = await createPromoCode(payload);

    if (status) {
      toasterStore.success({ text: message });
      $router.back();
    } else {
      toasterStore.error({ text: errors || "An error occurred while creating the promo code." });
    }
  } catch (error) {
    toasterStore.error({ text: "Failed to create the promo code. Please try again later." });
  }
};

onBeforeMount(async () => {
  const currency = localStorage.getItem("business");
  dynamicCurrency.value = JSON.parse(currency || {});
});
</script>

<style scoped src="../../../client/add-client/add-client.css" />
<style scoped src="./add-promocode.css" />