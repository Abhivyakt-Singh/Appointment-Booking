<template>
  <v-form class="main" @submit.prevent="onSubmitHandler">
    <div v-if="isLoading">
      <div class="loader-container">
        <v-progress-circular color="#00be70" indeterminate />
      </div>
    </div>
    <div v-else>
      <Header fromPage="Setting" title="Gift Card" subtitle="Edit Gift Card" btnContained="Save" btn-border="Delete"
        toPage="/setting/gift-card/manage-giftcard" btnContainedType="sumbit" :isSubmitting="isSubmitting"
        @onSomeDeleteHandler="onSomeDeleteHandler" :isDeleting="isDeleting" :crossIcon="true" :headerBtnContain="true"
        centerPage="/setting/gift-card" />
      <MobileHeader title="Edit Gift Card" fromPage="/setting/gift-card" blank=" " />
      <div class="card-container">
        <div class="card-main">
          <div class="content-container">
            <div class="info-left">
              <h5>Basic Details of Gift Card</h5>
              <p>
                Add details below to set up your Gift Card. When you're done, your clients will be able to access and purchase your Gift Card through the Salonnz app.
              </p>
            </div>
            <v-card class="input-card" style="box-shadow: var(--shadow) !important">
              <div class="input-container mT-1">
                <v-text-field class="details-input mb-4" density="comfortable" color="#00be70" label="Gift Card Name"
                  variant="outlined" v-model.trim="giftCardInfo.name" />
                <v-text-field :prefix="businessState?.currency" class="details-input mb-4" density="comfortable"
                  color="#00be70" label="Price" variant="outlined" v-model.number="giftCardInfo.price" />
              </div>
              <div class="input-container">
                <v-text-field :prefix="businessState?.currency" class="details-input mb-4" density="comfortable"
                  color="#00be70" label="value" variant="outlined" v-model.number="giftCardInfo.value" />
                <v-switch label="Charge Service Tax" inset class="font-weight-bold custom-switch" color="#47c43c"
                  value="#47c43c" v-model.number="giftCardInfo.charge_service_tax" :false-value="0"
                  :true-value="1" />
              </div>
            </v-card>
          </div>
          <div class="content-container">
            <div class="info-left">
              <h5>Additional Details</h5>
              <p>Choose Occassion for gift card design. If there are any rules or settings attached to your gift card it's a good place to mention them.</p>
            </div>
            <v-card class="input-card" style="box-shadow: var(--shadow) !important">
              <div class="input-container">
                <v-select class="details-input mb-4" density="comfortable" color="#00be70" label="Select Occasion"
                  :items="occasions" item-title="name" item-value="id" variant="outlined"
                  v-model.number="giftCardInfo.occasions_id" />
              </div>
              <div class="input-container">
                <v-select class="details-input mb-4" density="comfortable" color="#00be70" label="Expiration"
                  :items="serviceExpireTimeItems" variant="outlined"
                  v-model.number="giftCardInfo.service_expiration_time" />
                <v-switch inset class="font-weight-bold custom-switch" v-model.number="giftCardInfo.available_online"
                  :false-value="0" :true-value="1" label="Available for online purchase" color="#47c43c"
                  value="#47c43c" />
              </div>
              <div class="input-container">
                <v-textarea class="details-input mb-4" density="comfortable" color="#00be70" label="Terms & Conditions"
                  placeholder="Write  terms & conditions here..." variant="outlined"
                  v-model.trim="giftCardInfo.terms_and_condition" />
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
                <div class="selected-card" v-for="itemData in selectedServices.flatMap((item) => item.services)">
                  <div class="data">
                    <h2 class="font-color capitalize-first">{{ itemData.name }}</h2>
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
              <h2 class="blue-font text-center cursor-pointer" @click="serviceStore.open">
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
                <div v-ripple class="edit-btn" @click="serviceStore.open">
                  <v-icon icon="mdi-pencil" size="18" color="#00be70" />
                  <span class="Edit-btn"> Edit Service </span>
                </div>
              </div>
              <div class="search-service m-none">
                <v-icon icon="mdi-magnify" size="22" color="rgb(86, 106, 127)" />
                <input placeholder="Search Services" />
              </div>
            </v-card>
          </div>
        </div>
      </div>
      <service :showService="showService" @callparentFun="selectedItemFun" />
      <staff :showStaff="showStaff" />
      <div class="Save both-btn hide-desktop">
        <v-btn class="both-btn btn-border">Delete</v-btn>
        <v-btn class="btn-containined">Save</v-btn>
      </div>
      <StickyBottom />
      <template v-if="serviceStore.isOpen">
        <ServiceModal @getSelectedServicesEmit="getSelectedServicesEmit" :existedServices="selectedServices"
          v-if="categoryWithServices.length > 0" />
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
import useGiftCard from "@/composables/useGiftCard";
import { useServiceStore } from "@/store/service";
import { useToasterStore } from "@/store/toaster";

useHead({ title: "Settings/GiftCard/Edit Manage Gift Card" });
definePageMeta({ layout: false });

const toasterStore = useToasterStore();
const router = useRouter();
const route = useRoute();
const { showGiftCard, getGiftCardOccasion, updateGiftCard, deleteGiftCard } = useGiftCard();
const { getServiceCategoryWithServices } = useService();
const serviceStore = useServiceStore();

const businessState = ref('');
const isLoading = ref(false);
const occasions = ref([]);
const selectedServices = ref([]);
const categoryWithServices = ref([]);
const isSubmitting = ref(false);
const isDeleting = ref(false);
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
  occasion_images: 1,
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

const selectedItemFun = () => {
  selectedItem.value = true;
  showService.value = false;
};

const sortedPriceValue = (price_options) =>
  price_options.sort((a, b) => a.price - b.price)[0].price;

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

const getSelectedServicesEmit = (services, servicesIds) => {
  selectedServices.value = services;
};

const deleteServiceById = (serviceId) => {
  isSubmitting.value = !isSubmitting.value;
  giftCardInfo.value.services = giftCardInfo.value.services.filter(
    (id) => id !== serviceId
  );
  selectedServices.value = selectedServices.value.map((category) => ({
    ...category,
    services: category.services.filter((service) => service.id !== serviceId),
  }));
  isSubmitting.value = !isSubmitting.value;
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

  if (!/^-?\d+$/.test(giftCardInfo.value.price) || !/^-?\d+$/.test(giftCardInfo.value.value)) {
    toasterStore.error({ text: "Value of price or value is invalid" });
    isSubmitting.value = !isSubmitting.value;
    return;
  }

  if (!giftCardInfo.value.services.length) {
    toasterStore.error({ text: "At Least Select One Service" });
    isSubmitting.value = !isSubmitting.value;
    return;
  }
  const { status } = await updateGiftCard({
    ...giftCardInfo.value,
    services: selectedServices.value.flatMap((item) =>
      item.services.map((service) => service.id)
    ),
  });
  if (status) {
    toasterStore.success({ text: "Gift Card Updated Successfully" });
    router.back();
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
  }
  isSubmitting.value = !isSubmitting.value;
};

const onSomeDeleteHandler = async () => {
  if (!isPermissionGrantHandler('delete_gift_card')) {
    toasterStore.error({ text: "You dont have enough permission" });
    return;
  }
  isDeleting.value = !isDeleting.value;
  const { status } = await deleteGiftCard(route.params.id);
  if (status) {
    toasterStore.success({ text: "Gift Card Deleted Successfully" });
    router.back();
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
  }
  isDeleting.value = !isDeleting.value;
};

onBeforeMount(async () => {
  const currency = localStorage.getItem("business")
  businessState.value = JSON.parse(currency || {})
  isLoading.value = !isLoading.value;
  const { giftcard } = await showGiftCard(route.params.id);
  giftCardInfo.value = {
    ...giftcard,
    giftcard_id: giftcard.id,
    name: giftcard.name,
    price: giftcard.price,
    value: giftcard.value,
    charge_service_tax: +giftcard.charge_service_tax,
    occasions_id: +giftcard.occasions_id,
    service_expiration_time: +giftcard.service_expiration_time,
    terms_and_condition: giftcard.terms_and_condition,
    occasion_images: +giftcard.occasion_images,
    available_online: +giftcard.available_online,
    status: +giftcard.status,
    services: giftcard.services.map((item) => item.id),
  };
  const { data: servicesData } = await getServiceCategoryWithServices();
  categoryWithServices.value = servicesData;
  selectedServices.value = getFilterData(giftcard.services);
  const { data: occasionData } = await getGiftCardOccasion();
  occasions.value = occasionData;
  isLoading.value = !isLoading.value;
});
</script>

<style scoped src="../../../client/add-client/add-client.css" />
<style scoped src="../add-giftcard/add-giftcard.css" />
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
  .btn-border {
    border: 1px solid var(--red-font) !important;
    color: var(--red-font) !important;
  }

  .card-container {
    height: calc(100vh - 9.8rem);
  }

  .Save {
    padding: 0 1rem !important;
    bottom: 1rem !important;
  }

  .hide-desktop {
    border-top: none !important;
  }
}
</style>