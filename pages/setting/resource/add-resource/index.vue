<template>
  <div class="main">
    <v-form class="main" @submit.prevent="onSubmitHandler">
      <Header fromPage="Setting" title="Resource" subtitle="Add Resource" btnContained="Save" toPage="/setting/resource"
        centerPage="/setting/resource" btnContainedType="sumbit" :isSubmitting="isSubmitting" :isDeleting="isDeleting"
        :crossIcon="true" :headerBtnContain="true" />
      <MobileHeader title="Add New Resource" fromPage="/setting/resource" blank=" " />
      <div class="card-container">
        <div class="card-main">
          <div class="content-container">
            <div class="info-left none">
              <h5>Basic Resource details</h5>
              <p>Add resource name and some short description.</p>
            </div>
            <v-card class="input-card">
              <div class="input-container mtInput">
                <v-text-field density="comfortable" class="details-input" color="#002478" v-model="resourceInfo.name"
                  :rules="[(v) => !!v || 'Resource Name is required']" label="Resource Name *"
                  variant="outlined" />
              </div>
              <div class="input-container mtInput">
                <v-textarea density="comfortable" class="details-input" color="#002478"
                  v-model="resourceInfo.description" label="Description" variant="outlined" />
              </div>
            </v-card>
          </div>
          <div class="content-container">
            <div class="info-left">
              <h5>Assigned Services</h5>
              <p>Add services you want to include for this resource</p>
            </div>
            <v-card class="input-card">
              <div class="selected-services-container title">
                <h5>
                  Selected Services({{ selectedServices.flatMap((item) => item.services).length }})
                </h5>
                <div @click="store.open" v-if="selectedServices.length" v-ripple class="edit-btn">
                  <v-icon icon="mdi-pencil" size="18" color="#002478" />
                  <span class="Edit-btn"> Edit Service </span>
                </div>
              </div>
              <div class="search-service m-none">
                <v-icon icon="mdi-magnify" size="18" color="#002478" />
                <input placeholder="Search Services" v-model.trim="searchService" />
              </div>
              <div v-if="selectedServices.length" class="hide-mobile">
                <ServiceCards :data="filteredSearchServices.length ? filteredSearchServices : selectedServices" />
              </div>
              <div v-else>
                <AddServices @click="store.open"
                  cardText=" Assign services for this resource to be available for booking. " />
              </div>
            </v-card>
          </div>
        </div>
      </div>
      <StickyBottom rightText="Save" />
      <template v-if="store.isOpen">
        <ServiceModal @getSelectedServicesEmit="getSelectedServicesEmit" :existedServices="selectedServices" />
      </template>
      <ToastModal />
    </v-form>
  </div>
</template>

<script setup>
import ToastModal from "@/components/toast-modal";
import ServiceModal from "@/modals/serviceModal";
import Header from "@/components/reusable/header.vue";
import MobileHeader from "@/components/reusable/mobile-header.vue";
import StickyBottom from "@/components/reusable/sticky-bottom.vue";
import ServiceCards from "@/components/service/service-cards.vue";
import AddServices from "@/components/service/add-services.vue";
import { useServiceStore } from "@/store/service";
import { useToasterStore } from "@/store/toaster";

useHead({ title: "Settings/Resource/Add Resource" });
definePageMeta({ layout: false });

const store = useServiceStore();
const { $router } = useNuxtApp();
const { createResource } = useResource();
const toasterStore = useToasterStore();

const isSubmitting = ref(false);
const isDeleting = ref(false);
const selectedServices = ref([]);
const searchService = ref("");
const filteredSearchServices = ref([]);
const resourceInfo = ref({
  name: "",
  description: "",
  service: [],
  status: 1,
});

const getSelectedServicesEmit = (services, servicesIds) => {
  selectedServices.value = services;
  resourceInfo.value.service = servicesIds;
};

watch(
  () => searchService.value,
  () => {
    if (searchService.value.length >= 3) {
      const keyword = searchService.value.toLowerCase();
      filteredSearchServices.value = selectedServices.value.filter(
        ({ services }) =>
          services.some((service) =>
            service.name.toLowerCase().includes(keyword)
          )
      );
    } else {
      filteredSearchServices.value = [];
    }
  }
);

const onSubmitHandler = async () => {
  isSubmitting.value = !isSubmitting.value;
  if (!resourceInfo.value.name) {
    toasterStore.error({ text: "Please Correct All Form Errors" });
    isSubmitting.value = !isSubmitting.value;
    return;
  }

  if (!selectedServices.value.length) {
    toasterStore.error({ text: "At Least Select One Service" });
    isSubmitting.value = !isSubmitting.value;
    return;
  }

  const { status } = await createResource(resourceInfo.value);

  if (status) {
    toasterStore.success({ text: "Resource Created Successfully" });
    $router.back();
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
  }
  isSubmitting.value = !isSubmitting.value;
};
</script>
<style scoped src="../../../client/add-client/add-client.css" />
<style scoped src="../../../staff/add-staff/add-staff.css" />
<style scoped src="./add-resource.css" />
<style scoped src="../resource.css" />