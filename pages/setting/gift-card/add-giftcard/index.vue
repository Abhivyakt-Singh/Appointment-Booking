<template>
  <v-form class="main" @submit.prevent="onSubmitHandler">
    <div v-if="isLoading">
      <div class="loader-container">
        <v-progress-circular color="#002478" indeterminate />
      </div>
    </div>
    <div v-else>
      <Header fromPage="Setting" title="Gift Card" subtitle="Add Gift Card" btnContained="Save"
        centerPage="/setting/gift-card" toPage="/setting/gift-card/manage-giftcard" btnContainedType="sumbit"
        :isSubmitting="isSubmitting" :crossIcon="true" :headerBtnContain="true" />
      <MobileHeader title="Add New Gift Card" fromPage="/setting/gift-card" blank=" " />
      <div class="card-container">
        <div class="card-main">
          <div class="content-container">
            <div class="info-left none">
              <h5>Basic Details of Gift Card</h5>
              <p>
                Add details below to set up your Gift Card. When you're done,
                your clients will be able to access and purchase your Gift Card through the Salonnz app.
              </p>
            </div>
            <v-card class="input-card" style="box-shadow: var(--shadow) !important">
              <div class="input-container mT-1">
                <v-text-field class="details-input mb-4" density="comfortable" color="#002478" label="Gift Card Name"
                  variant="outlined" v-model.trim="giftCardInfo.name"
                  :rules="[(v) => !!v || 'Name is required!']" />
                <v-text-field :prefix="businessState?.currency" class="details-input mb-4" density="comfortable"
                  color="#002478" label="Price" variant="outlined" v-model.number="giftCardInfo.price"
                  :rules="[(v) => !!v || 'Price is required!']" />
              </div>
              <div class="input-container">
                <v-text-field :prefix="businessState?.currency" class="details-input mb-4" density="comfortable"
                  color="#002478" label="value" variant="outlined" v-model.number="giftCardInfo.value"
                  :rules="[(v) => !!v || 'Value is required!']" />
                <v-switch label="Charge Service Tax" inset class="font-weight-bold custom-switch" color="#00be70"
                  v-model.number="giftCardInfo.charge_service_tax" :false-value="0" :true-value="1" />
              </div>
            </v-card>
          </div>
          <div class="content-container">
            <div class="info-left">
              <h5>Additional Details</h5>
              <p>Choose Occassion for gift card design. If there are any rules or settings attached to your gift card
                it's a good place to mention them.</p>
            </div>
            <v-card class="input-card" style="box-shadow: var(--shadow) !important">
              <div class="input-container">
                <v-select class="details-input mb-4" density="comfortable" color="#002478" label="Select Occasion"
                  :items="occasions" item-title="name" item-value="id" variant="outlined"
                  v-model.number="giftCardInfo.occasions_id" />
              </div>
              <div class="input-container">
                <v-select class="details-input mb-4" density="comfortable" color="#002478" label="Expiration"
                  :items="serviceExpireTimeItems" variant="outlined"
                  v-model.number="giftCardInfo.service_expiration_time" />
                <v-switch inset class="font-weight-bold custom-switch" v-model.number="giftCardInfo.available_online"
                  :false-value="0" :true-value="1" label="Available for online purchase" color="#00be70" />
              </div>
              <div class="input-container">
                <div class="mtInput" style="height: 200px; padding-bottom: 50px;margin:1rem">
                  <QuillEditor ref="myQuillEditor" :options="globalOptions" @blur="changeAboutText" />
                </div>
              </div>
            </v-card>
          </div>

          <div class="content-container valid_service">
            <div class="info-left">
              <h5>Valid Services</h5>
              <p>Add the services valid for the gift card purchase</p>
            </div>
            <v-card class="input-card m-none" style="box-shadow: var(--shadow) !important">
              <div v-if="selectedServices.flatMap((item) => item.services).length" class="service-box">
                <div class="selected-card" v-for="itemData in selectedServices.flatMap(
                  (item) => item.services
                )">
                  <div class="data">
                    <h2 class="font-color capitalize-first">
                      {{ itemData.name }}
                    </h2>
                  </div>
                  <div class="price">
                    <h2 class="blue-font">
                      From ${{ sortedPriceValue(itemData.price_options || []) }}
                    </h2>
                  </div>
                  <div class="text-end">
                    <v-icon class="cursor-pointer" color="#f00"
                      @click="deleteServiceById(itemData.id)">mdi-delete</v-icon>
                  </div>
                </div>
              </div>
              <h2 class="blue-font text-center cursor-pointer mt-2" @click="serviceStore.open">
                <v-icon>mdi-plus-circle-outline</v-icon> Add new services
              </h2>
            </v-card>
            <v-card class="input-card d-none" style="box-shadow: var(--shadow) !important;">
              <div class="selected-services-container title selected-servicecard">
                <h5>
                  Selected Services({{
                    selectedServices.flatMap((item) => item.services).length
                  }})
                </h5>
              </div>
              <AddServices @click="serviceStore.open"
                cardText=" Assign services for this Add-ons to be available for booking." />
            </v-card>
          </div>
        </div>
      </div>
      <service :showService="showService" @callparentFun="selectedItemFun" />
      <staff :showStaff="showStaff" />
      <div class="Save hide-desktop">
        <v-btn class="btn-containined">Save</v-btn>
      </div>
      <StickyBottom />
      <template v-if="serviceStore.isOpen">
        <ServiceModal @getSelectedServicesEmit="getSelectedServicesEmit" :existedServices="selectedServices" />
      </template>
      <ToastModal />
    </div>
  </v-form>
</template>

<script setup>
import Header from "@/components/reusable/header.vue";
import MobileHeader from "@/components/reusable/mobile-header.vue";
import service from "@/components/service/service.vue";
import staff from "@/components/reusable/right-drawer/staff.vue";
import ServiceModal from "@/modals/serviceModal";
import ToastModal from "@/components/toast-modal";
import AddServices from "../../../../components/service/add-services.vue";
import { QuillEditor } from "@vueup/vue-quill";
import "@vueup/vue-quill/dist/vue-quill.snow.css";
import { useServiceStore } from "@/store/service";
import { useToasterStore } from "@/store/toaster";

useHead({ title: "Settings/GiftCard/Add Gift Card" });
definePageMeta({ layout: false });

const toasterStore = useToasterStore();
const router = useRouter();
const { createGiftCard, getGiftCardOccasion } = useGiftCard();
const serviceStore = useServiceStore();

const businessState = ref('');
const isLoading = ref(false);
const myQuillEditor = ref();
const selectedServices = ref([]);
const isSubmitting = ref(false);
const occasions = ref([]);
const showService = ref(false);
const showStaff = ref(false);
const selectedItem = ref(false);
const giftCardInfo = ref({
  name: "",
  price: "",
  value: "",
  charge_service_tax: 0,
  occasions_id: 1,
  service_expiration_time: 0,
  terms_and_condition: "",
  occasion_images: "1",
  available_online: 0,
  status: 1,
  services: [],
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
  placeholder: "Write Terms & Conditions here...",
  theme: "snow",
};

const sortedPriceValue = (price_options) => price_options.sort((a, b) => a.price - b.price)[0].price;

const getSelectedServicesEmit = (services, servicesIds) => {
  selectedServices.value = services;
  giftCardInfo.value.services = servicesIds;
};

const selectedItemFun = () => {
  selectedItem.value = true;
  showService.value = false;
};

const deleteServiceById = (serviceId) => {
  giftCardInfo.value.services = giftCardInfo.value.services.filter(
    (id) => id !== serviceId
  );
  selectedServices.value = selectedServices.value.map((category) => ({
    ...category,
    services: category.services.filter((service) => service.id !== serviceId),
  }));
};

const changeAboutText = (data) => {
  const finalHtml = data.value.querySelector(".ql-editor").innerHTML;
  giftCardInfo.value.terms_and_condition = finalHtml;
};

const onSubmitHandler = async () => {
  isSubmitting.value = !isSubmitting.value;
  if (
    !giftCardInfo.value.name &&
    !giftCardInfo.value.price &&
    !giftCardInfo.value.value
  ) {
    toasterStore.error({ text: "Please Correct All Form Errors" });
    isSubmitting.value = !isSubmitting.value;
    return;
  }

  if (typeof giftCardInfo.value.price !== 'number' || typeof giftCardInfo.value.value !== 'number') {
    toasterStore.error({ text: "Value of price or value is invalid" });
    isSubmitting.value = !isSubmitting.value;
    return;
  }

  if (!giftCardInfo.value.services.length) {
    toasterStore.error({ text: "At Least Select One Service" });
    isSubmitting.value = !isSubmitting.value;
    return;
  }

  const { status } = await createGiftCard(giftCardInfo.value);
  if (status) {
    toasterStore.success({ text: "Gift Card Created Successfully" });
    router.back();
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
  }
  isSubmitting.value = !isSubmitting.value;
};

onBeforeMount(async () => {
  const currency = localStorage.getItem("business")
  businessState.value = JSON.parse(currency || {})
  isLoading.value = !isLoading.value;
  const { data: occasionData } = await getGiftCardOccasion();
  occasions.value = occasionData;
  isLoading.value = !isLoading.value;
});
</script>

<style scoped src="../../../client/add-client/add-client.css" />
<style scoped src="./add-giftcard.css" />
<style scoped src="../../../staff/add-staff/add-staff.css" />
<style scoped>
:deep(.custom-switch .v-input__control) {
  grid-area: auto;
}

:deep(.v-radio) {
  font-size: 1.6rem;
}

.mT-1 {
  margin-top: 1.2rem;
}

:deep(.custom-switch .v-switch__thumb) {
  color: white !important;
}

@media (max-width: 950px) {
  .card-container {
    height: calc(100vh - 9.5rem);
  }
}
</style>