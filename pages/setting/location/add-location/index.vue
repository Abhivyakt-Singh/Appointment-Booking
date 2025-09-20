<template>
  <v-form class="main" @submit.prevent="onSubmitHandler">
    <div v-if="isLoading">
      <div class="loader-container">
        <v-progress-circular color="#002478" indeterminate />
      </div>
    </div>
    <div v-else>
      <Header fromPage="Setting" title="Location" subtitle="Add New Location" btnContained="Save"
        toPage="/setting/location" centerPage="/setting/location" btnContainedType="sumbit" :isSubmitting="isSubmitting"
        :crossIcon="true" :headerBtnContain="true" />
      <MobileHeader title="Add New Location" fromPage="/setting/location" blank=" " />
      <div class="card-container">
        <div class="card-main">
          <div class="content-container">
            <div class="info-left none">
              <h5>Basic Location Detail</h5>
              <p>
                Add locations to share some or all of your services, staff
                members, gift cards.
              </p>
            </div>
            <v-card class="input-card">
              <div class="input-container mtInput">
                <v-text-field class="details-input" density="comfortable" color="#002478"
                  v-model.trim="locationInfo.name" :rules="[(v) => !!v || 'Name is required']" label="Location Name *"
                  variant="outlined" />
                <div class="details-input">
                  <p class="status-text">Status:</p>
                  <ToggleButton :isSwitchOn="locationInfo.status" @update="updateStatus" />
                </div>
              </div>
              <div class="input-container mtInput">
                <v-text-field density="comfortable" class="details-input" color="#002478"
                  v-model.trim="locationInfo.phone" :rules="[(v) => !!v || 'Phone number is required']"
                  label="Phone Number *" variant="outlined" />
                <v-text-field density="comfortable" class="details-input" color="#002478"
                  v-model.trim="locationInfo.email" :rules="[(v) => !!v || 'Email is required']" label="Email *"
                  variant="outlined" />
              </div>
              <div class="input-container mtInput">
                <v-select class="select-input" density="comfortable" label="Country" :items="[
                  { title: 'INDIA', value: 0 },
                  { title: 'USA', value: 1 },
                  { title: 'Canada', value: 2 },
                  { title: 'UK', value: 3 },
                  { title: 'Australia', value: 4 },
                  { title: 'New Zealand', value: 5 },
                  { title: 'Ireland', value: 6 },
                ]" variant="outlined" v-model="locationInfo.country" disabled="true" />
                <v-text-field density="comfortable" class="details-input" color="#002478"
                  v-model.trim="locationInfo.address_line_1" label="Address line 1 *" variant="outlined"
                  :rules="[(v) => !!v || 'Address Line is required']" />
              </div>
              <div class="input-container mtInput">
                <v-text-field class="details-input" density="comfortable" color="#002478"
                  v-model.trim="locationInfo.address_line_2" label="Address line 2" variant="outlined" />
                <v-text-field density="comfortable" class="details-input" color="#002478"
                  v-model.trim="locationInfo.city" label="City *" variant="outlined"
                  :rules="[(v) => !!v || 'City is required']" />
              </div>
              <div class="input-container mtInput">
                <v-text-field class="details-input" density="comfortable" color="#002478"
                  label="State/Province/Region *" v-model.trim="locationInfo.state" variant="outlined"
                  :rules="[(v) => !!v || 'State is required']" />

                <v-text-field density="comfortable" class="details-input" color="#002478"
                  v-model.trim="locationInfo.zipcode" label="Zip/Postal Code *" variant="outlined"
                  :rules="[(v) => !!v || 'ZipCode is required']" />
              </div>
            </v-card>
          </div>
          <div class="content-container">
            <div class="info-left">
              <h5>Tax Rate</h5>
              <p>Manage your service tax rates and product tax rates.</p>
            </div>
            <v-card class="input-card overflow-visible">
              <div class="input-container mb-4">
                <v-text-field append-inner-icon="mdi mdi-percent" density="comfortable" class="details-input"
                  color="#002478" v-model.number="locationInfo.service_tax" label="Service Tax  Rate *"
                  variant="outlined" :rules="[(v) => !!v || 'Service tax rate is required']" />
                <v-text-field append-inner-icon="mdi mdi-percent" density="comfortable" class="details-input"
                  color="#002478" v-model.number="locationInfo.product_tax" label="Product Tax  Rate *"
                  variant="outlined" :rules="[(v) => !!v || 'Product tax rate is required']" />
              </div>
              <div class="d-flex align-center tax-radio position-relative">
                <v-radio-group inline v-model.number="locationInfo.tax_tyoe">
                  <v-radio label="Tax Include" :value="0" />
                  <v-radio label="Tax Exclude" :value="1" />
                </v-radio-group>
                <div class="help-icon">
                  <v-icon size="22" class="cursor-pointer" @mouseenter="hover = true"
                    @mouseleave="hover = false">mdi-help-circle-outline</v-icon>
                  <div class="popover font-color" v-show="hover">
                    <h2 class="mb-1">Tax Include</h2>
                    <p>
                      if selected all taxes will be calculation using this formula
                    </p>
                    <p class="font-weight-bold">
                      Tax = (Tax Rate * Retail price) / (1 + Tax Rate)
                    </p>
                    <p>For example 20% tax on a $10.00 item comes to $1.67</p>
                    <div class="border-t" style="margin-top: 1rem">
                      <h2 class="mb-1" style="margin-top: 1rem">Tax Exclude</h2>
                      <p>
                        if selected all taxes will be calculation using this formula
                      </p>
                      <p class="font-weight-bold">Tax = Retail * Tax</p>
                      <p>For example 20% tax on a $10.00 item comes to $2.00</p>
                    </div>
                  </div>
                </div>
              </div>
            </v-card>
          </div>
          <div class="content-container pb-2">
            <div class="info-left">
              <h5>Location Details</h5>
              <p>
                Add additional location details URL, latitude and longitude.
              </p>
            </div>
            <v-card class="input-card">
              <div class="input-container mtInput">
                <v-text-field density="comfortable" class="details-input" color="#002478"
                  v-model.trim="locationInfo.google_map_url" label="Google map URL " variant="outlined" />
              </div>
              <div class="input-container mtInput">
                <v-text-field density="comfortable" class="details-input" color="#002478"
                  v-model.trim="locationInfo.apple_map_url" label="Apple map URL " variant="outlined" />
              </div>
            </v-card>
          </div>
          <div class="Save">
            <v-btn class="btn-containined hide-desktop" @click="onSubmitHandler">
              <span class="btn-containined">Save</span>
            </v-btn>
          </div>
        </div>
      </div>
      <StickyBottom class="visible-none" />
      <ToastModal />
    </div>
  </v-form>
</template>

<script setup>
import Header from "@/components/reusable/header.vue";
import MobileHeader from "@/components/reusable/mobile-header.vue";
import StickyBottom from "@/components/reusable/sticky-bottom.vue";
import ToastModal from "@/components/toast-modal";
import ToggleButton from "../../../../components/reusable/toggle-button.vue";
import { useToasterStore } from "@/store/toaster";
import { useLocationStore } from "@/store/location";

definePageMeta({ layout: false });
useHead({ title: "Setting/Location/Add Location" });

const { $router } = useNuxtApp();
const { createLocations } = useLocation();
const locationStore = useLocationStore();
const toasterStore = useToasterStore();
const hover = ref(false);
const isLoading = ref(false);
const isSubmitting = ref(false);
const locationInfo = ref({
  name: "",
  phone: "",
  email: "",
  lat: "",
  lng: "",
  country: 0,
  tax: null,
  google_map_url: "",
  apple_map_url: "",
  city: "",
  state: "",
  zipcode: "",
  service_tax: "",
  product_tax: "",
  status: 1,
  address_line_1: "",
  address_line_2: "",
  tax_tyoe: 0,
});

const updateStatus = (status) => {
  locationInfo.value.status = status ? 1 : 0;
}

const onSubmitHandler = async () => {
  isSubmitting.value = !isSubmitting.value;
  if (
    !locationInfo.value.address_line_1 &&
    !locationInfo.value.city &&
    !locationInfo.value.state &&
    !locationInfo.value.zipcode &&
    !locationInfo.value.name &&
    !locationInfo.value.phone &&
    !locationInfo.value.email &&
    !locationInfo.value.service_tax &&
    !locationInfo.value.product_tax
  ) {
    toasterStore.error({ text: "Please Correct All Form Errors" });
    isSubmitting.value = !isSubmitting.value;
    return;
  }

  //Email Validation
  let validRegex =
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
  if (
    locationInfo.value.email != "" &&
    !locationInfo.value.email.match(validRegex)
  ) {
    toasterStore.error({ text: "Email Is Not Valid" });
    isSubmitting.value = !isSubmitting.value;
    return;
  }

  //Mobile Validation
  let mobileRegex = /^\d{10}$/;
  if (
    locationInfo.value.phone != "" &&
    !locationInfo.value.phone.match(mobileRegex)
  ) {
    toasterStore.error({ text: "Mobile Number Is Not Valid" });
    isSubmitting.value = !isSubmitting.value;
    return;
  }

  if (locationInfo.value.service_tax == "" || parseFloat(locationInfo.value.service_tax) < 0 || parseFloat(locationInfo.value.service_tax) > 100) {
    toasterStore.error({ text: "Service Tax is not valid" });
    isSubmitting.value = !isSubmitting.value;
    return;
  }

  if (locationInfo.value.product_tax == "" || parseFloat(locationInfo.value.product_tax) < 0 || parseFloat(locationInfo.value.product_tax) > 100) {
    toasterStore.error({ text: "Product Tax is not valid" });
    isSubmitting.value = !isSubmitting.value;
    return;
  }

  let latRegex = /^\d+$/;
  if (locationInfo.value.lat != "" && !locationInfo.value.lat.toString().match(latRegex)) {
    toasterStore.error({ text: "Latitude only accept valid number" });
    isSubmitting.value = !isSubmitting.value;
    return;
  }

  if (locationInfo.value.lng != "" && !locationInfo.value.lng.toString().match(latRegex)) {
    toasterStore.error({ text: "Longitude only accept valid number" });
    isSubmitting.value = !isSubmitting.value;
    return;
  }

  const { status, message } = await createLocations(locationInfo.value);

  if (status) {
    toasterStore.success({ text: "Location Created Successfully" });
    $router.back();
  } else {
    toasterStore.error({ text: message });
  }
  isSubmitting.value = !isSubmitting.value;
};

const updateCountryFromLocation = () => {
  if (locationStore.locations.length > 0) {
    // Find location with ID 1 from all locations in the store
    const location = locationStore.locations.find(loc => loc.id === 1);
    if (location) {
      locationInfo.value.country = parseInt(location.country) ?? 0;
    }
  }
};

watch(() => locationStore.locations, () => {
  updateCountryFromLocation();
}, { immediate: true });

onBeforeMount(() => {
  // If locations aren't already loaded, fetch them
  if (locationStore.locations.length === 0) {
    locationStore.fetchGlobalLocations();
  } else {
    // If locations are already loaded, update country immediately
    updateCountryFromLocation();
  }
});
</script>

<style scoped src="../../../client/add-client/add-client.css" />
<style scoped src="./add-location.css" />
<style scoped src="../location.css" />