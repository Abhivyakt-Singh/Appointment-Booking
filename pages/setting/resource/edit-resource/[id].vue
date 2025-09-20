<template>
  <v-form @submit.prevent="onSubmitHandler" class="main">
    <div v-if="isLoading">
      <div class="loader-container">
        <v-progress-circular color="#002478" indeterminate />
      </div>
    </div>
    <div v-else>
      <div class="main">
        <Header fromPage="Setting" title="Resource" subtitle="Edit Resources" @onSomeDeleteHandler="onDeleteHandler"
          btnBorder="Delete" btnContainedType="sumbit" btnContained="Save" centerPage="/setting/resource"
          toPage="/setting/resource" :isSubmitting="isSubmitting" :isDeleting="isDeleting" :crossIcon="true"
          :headerBtnContain="true" />
        <MobileHeader title="Edit Resource" fromPage="/setting/resource" blank=" " />
        <div class="card-container">
          <div class="card-main">
            <div class="content-container">
              <div class="info-left none">
                <h5>Basic Resource details</h5>
                <p>Add resource name and some short description.</p>
              </div>
              <v-card class="input-card">
                <div class="input-container mtInput">
                  <v-text-field density="comfortable" class="details-input" color="#002478"
                    v-model.trim="resourceInfo.name" :rules="[(v) => !!v || 'Resource Name is required']"
                    label="Resource Name *" variant="outlined" />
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
                <div class="search-service mobileHide">
                  <v-icon icon="mdi-magnify" size="22" color="rgb(86, 106, 127)" />
                  <input placeholder="Search Services" v-model.trim="searchService" />
                </div>
                <div v-if="selectedServices.length" class="hide-mobile">
                  <ServiceCards :editData="filteredSearchServices.length
                    ? filteredSearchServices
                    : selectedServices
                    " :isEditabled="true" />
                </div>
                <div v-else>
                  <AddServices @click="store.open" />
                </div>
              </v-card>
            </div>
          </div>
        </div>
        <StickyBottom rightText="Save" leftText="Delete" />
        <template v-if="store.isOpen">
          <ServiceModal @getSelectedServicesEmit="getSelectedServicesEmit" :existedServices="selectedServices"
            v-if="categoryWithServices.length > 0" />
        </template>
        <ToastModal />
      </div>
    </div>
  </v-form>
</template>

<script setup>
import ServiceModal from "@/modals/serviceModal";
import ToastModal from "@/components/toast-modal";
import Header from "@/components/reusable/header.vue";
import MobileHeader from "@/components/reusable/mobile-header.vue";
import StickyBottom from "@/components/reusable/sticky-bottom.vue";
import ServiceCards from "@/components/service/service-cards.vue";
import AddServices from "@/components/service/add-services.vue";
import { useServiceStore } from "@/store/service";
import { useToasterStore } from "@/store/toaster";

useHead({ title: "Settings/Resource/Edit Resource" });
definePageMeta({ layout: false });

const { showResourceById, updateResource, deleteResourceById } = useResource();
const { getServiceCategoryWithServices } = useService();
const store = useServiceStore();
const { $router } = useNuxtApp();
const toasterStore = useToasterStore();
const route = useRoute();

const resourceDetail = ref(null);
const categoryWithServices = ref([]);
const selectedServices = ref([]);
const searchService = ref("");
const filteredSearchServices = ref([]);
const isSubmitting = ref(false);
const isDeleting = ref(false);
const isLoading = ref(false);
const resourceInfo = ref({
  name: "",
  description: "",
  service: [],
});

const getSelectedServicesEmit = (services) => {
  selectedServices.value = services;
};

const getFilterData = (data) =>
  categoryWithServices.value &&
  categoryWithServices.value
    .map((item) => ({
      ...item,
      services: data?.filter(
        (cat) => Number(cat.category_id) === Number(item.id)
      ),
    }))
    .filter((item) => item.services.length > 0);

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

const onDeleteHandler = async () => {
  if (isPermissionGrantHandler("delete_resource")) {
    toasterStore.error({ text: "you don't have enough permission" });
    return;
  }
  isDeleting.value = !isDeleting.value;
  const { status } = await deleteResourceById({
    resource_id: route.params.id,
  });
  if (status) {
    toasterStore.success({ text: "Resource Deleted Successfully" });
    $router.back();
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
  }
  isDeleting.value = !isDeleting.value;
};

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

  const { status } = await updateResource({
    ...resourceInfo.value,
    resource_id: route.params.id,
    status: 1,
    service: selectedServices.value.flatMap((cat) =>
      cat.services.map((ser) => ser.id)
    ),
  });

  if (status) {
    toasterStore.success({ text: "Resource Updated Successfully" });
    $router.back();
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
  }
  isSubmitting.value = !isSubmitting.value;
};

onBeforeMount(async () => {
  isLoading.value = !isLoading.value;
  const { data: resData } = await showResourceById({
    resource_id: route.params.id,
  });
  const { data: resServices } = await getServiceCategoryWithServices();
  resourceInfo.value = resData;
  categoryWithServices.value = resServices;
  if (resData && resServices) {
    const { data } = await showResourceById({ resource_id: resData.id });
    resourceDetail.value = data;
    selectedServices.value = getFilterData(resourceDetail?.value?.services);
  }
  isLoading.value = !isLoading.value;
});
</script>

<style scoped src="../../../client/add-client/add-client.css" />
<style scoped src="../../../staff/add-staff/add-staff.css" />
<style scoped>
.selected-services-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.selected-services-container h5,
.title {
  font-size: 1.4rem;
}

.edit-btn {
  border: 0.1rem solid #002478;
  padding: 0.5rem 1rem;
  border-radius: 0.4rem;
  color: #002478;
  cursor: pointer;
  font-weight: 500;
  display: flex;
  align-items: center;
  column-gap: 0.2rem;
}

.search-service {
  margin-top: 1.4rem;
  border-radius: 5rem;
  padding: 0 1.5rem;
  border: 0.1rem solid #566a7f;
  display: flex;
  align-items: center;
}

.search-service input {
  padding: 0.8rem 1rem;
  flex: 1;
  outline: none;
  border: none;
}

.Edit-btn {
  font-size: 1rem;
}

@media (max-width: 950px) {
  .Save .btn-containined {
    width: 100%;
  }

  .bottom-sticky-btn-container {
    position: fixed !important;
    padding: 1rem !important;
  }

  .main {
    overflow: hidden;
  }

  .mobileHide {
    display: none;
  }
}
</style>
<style scoped src="../resource.css" />