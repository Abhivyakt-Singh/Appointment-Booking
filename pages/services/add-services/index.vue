<template>
  <v-form class="main" @submit.prevent="uploadImage">
    <div v-if="isLoading">
      <div class="loader-container">
        <v-progress-circular color="#002478" indeterminate />
      </div>
    </div>
    <div v-else>
      <Header fromPage="Service" title="Add Service" btnContained="Save" toPage="/services" btnContainedType="sumbit"
        :isSubmitting="isSubmitting" customStyle="z-index:1" :crossIcon="true" :headerBtnContain="true" />
      <MobileHeader title="Add Service" fromPage="/services" toPage="" />
      <div class="card-container">
        <div class="card-main">
          <div class="content-container" style="position: relative;z-index: 10;">
            <div class="info-left none">
              <h5>Service Basic Details</h5>
              <p class="serA-para">
                Add a service name and choose the relevant category and add a
                short description.
              </p>
            </div>
            <v-card class="input-card" style=" box-shadow: var(--shadow) !important;">
              <div class="input-container mtInput">
                <v-text-field class="details-input" density="comfortable" color="#002478"
                  v-model.trim="servicesInfo.name" label="Service Name *" variant="outlined"
                  :rules="[(v) => !!v || 'Service Name is required!']"></v-text-field>
                <v-select class="select-input mmt-1" density="comfortable" label="Select Category *" color="#002478"
                  :items="serviceCategoryWithServices" item-title="name" item-value="id" variant="outlined"
                  v-model.number="servicesInfo.category_id"
                  :rules="[(v) => !!v || 'Service Category is required!']"></v-select>
              </div>
              <div class="mtInput" style="height: 200px; padding-bottom: 50px">
                <QuillEditor ref="myQuillEditor" :options="globalOptions" @blur="changeAboutText" />
              </div>
              <div class="upload-container___">
                <div class="upload">
                  <div class="upload-container___">
                    <div class="upload">
                      <input style="display: none" ref="fileInput" type="file" name="file-upload" accept="image/*"
                        @change="onUploadFilesHandler" />
                      <div class="upload-icon-container__">
                        <div class="upload_icon" @click="() => $refs.fileInput.click()">
                          <img src="~/assets/images/client/image-uplo.png" alt="" width="50" />
                          <div class="upl-text">Add Image</div>
                        </div>
                        <div class="uploaded-icon" v-for="(url, index) in previewImage" :key="index">
                          <div class="delete-btn" @click.stop="deleteImage(index)">
                            <v-icon icon="mdi-delete-outline" size="22" color="#ef0909"></v-icon>
                          </div>
                          <img :src="url" alt="" width="64" class="upImg"
                            style="object-fit: cover; border-radius: 8px" />
                        </div>
                      </div>
                    </div>
                    <div v-if="showCroppie" class="crop-box">
                      <div class="action-cropper-buttons">
                        <div class="adjust-text">Adjust Photos</div>
                        <div class="button-box">
                          <button @click="cancelCroppie">
                            <v-icon icon="mdi-delete-outline" size="22" color="#ef0909"></v-icon>
                          </button>
                          <div class="button" @click.stop="cropImage">Continue</div>
                        </div>
                      </div>
                      <div class="crop-showcase">
                        <div id="croppie"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </v-card>
          </div>

          <div class="content-container" v-if="showLocationDiv">
            <div class="info-left">
              <h5>Location <span class="red-font">*</span></h5>
              <p class="serA-para">
                Choose the location where the service will take place.
              </p>
            </div>
            <v-card class="input-card" style="box-shadow: var(--shadow) !important;">
              <Location @onLocationId="onLocationIdHandler" :multiple="true" @showLocation="showLocation"
                @isLocationSelected="isLocationSelected" />
            </v-card>
          </div>

          <div class="content-container" v-if="true">
            <div class="info-left">
              <h5>Staff <span class="red-font">*</span></h5>
              <p class="serA-para">Assign team members to the service.</p>
            </div>
            <v-card class="input-card" style="box-shadow: var(--shadow) !important;">
              <div class="selected-services-container title mb-5">
                <h5>Selected Staff ({{ selectedStaffs.length }})</h5>
                <div @click="modalStaffOpenHandler(true)" v-ripple class="edit-btn" v-if="selectedStaffs.length">
                  <v-icon icon="mdi-pencil" size="18" color="#002478"></v-icon>
                  <span class="Edit-btn"> Edit Staff </span>
                </div>
              </div>
              <div class="text-center" v-if="!selectedStaffs.length">
                <img src="~/assets/images/user-icon.png" width="70" alt="" />
                <p>Assign staff for this service to be available for booking</p>
                <v-btn color="#002478" class="mt-4" @click="modalStaffOpenHandler">
                  <span class="white">Assign Staff</span>
                </v-btn>
              </div>
              <div class="selected-staff" v-if="selectedStaffs.length && !isMobile">
                <div class="selected-staff-list" v-for="staff in selectedStaffs" :key="staff.id">
                  <img v-if="staff?.image" :src="staff?.image" alt="" style=" width: 4rem; height: 4rem; border: 0.1rem solid #002478;
                  padding: .3rem" />
                  <div v-else class="letter-container">
                    <h1>{{ staff?.name[0] }}</h1>
                  </div>
                  <h3>{{ staff.name }}</h3>
                  <p>{{ staff.designation }}</p>
                </div>
              </div>
            </v-card>
          </div>

          <div class="content-container">
            <div class="info-left">
              <h5>Duration & Pricing</h5>
              <p class="serA-para">
                Add the pricing options and duration of the service.
              </p>
            </div>
            <v-card class="input-card pricing-card title duration" style="box-shadow: var(--shadow) !important;">
              <div>
                <div>
                  <div v-for="(option, index) in servicesInfo.price_options" :key="index" class="position-relative"
                    :class="{ active: isActive }">
                    <h3 class="blue_font" v-if="1 < servicesInfo.price_options.length">
                      Pricing Option {{ index + 1 }}
                    </h3>
                    <button class="close" @click="removeForm(index)" v-if="0 < index">
                      <v-icon>mdi-close</v-icon>
                    </button>
                    <h5 class="duration__">Duration</h5>
                    <v-checkbox label="This service requires processing time" class="duration-checkbox" v-model="servicesInfo.price_options[index].has_processing_time
                      " :true-value="1" :false-value="0" :disabled="index > 0 ? true : false"></v-checkbox>
                    <div class="input-container" v-if="servicesInfo?.price_options[index]?.has_processing_time
                    ">
                      <v-select class="select-input" density="comfortable" label="Setup Time*" color="#002478"
                        :items="timesItems" variant="outlined" v-model="servicesInfo.price_options[index].setup_time"
                        :rules="[(v) => !!v || 'Setup time is required!']"></v-select>
                      <v-select class="select-input" density="comfortable" label="Processing Time*" color="#002478"
                        :items="timesItems" variant="outlined" v-model="servicesInfo.price_options[index].processing_time
                          " :rules="[(v) => !!v || 'Processing time is required!']"></v-select>
                      <v-select class="select-input" density="comfortable" label="Finish Time*" color="#002478"
                        :items="timesItems" variant="outlined" v-model="servicesInfo.price_options[index].finish_time"
                        :rules="[(v) => !!v || 'Finish time is required!']"></v-select>
                    </div>
                    <div class="input-container" v-if="!servicesInfo.price_options[index].has_processing_time
                    ">
                      <v-select class="select-input" density="comfortable" label="Duration" color="#002478"
                        :items="timesItems" item-value="value" item-title="title" variant="outlined"
                        v-model="servicesInfo.price_options[index].duration"
                        :rules="[(v) => !!v || 'Duration is required!']"></v-select>
                    </div>
                    <div class="input-container mtInput">
                      <v-select class="select-input" density="comfortable" label="Buffer Time Type"
                        :items="bufferTimeTypeItems" item-title="title" item-value="value" variant="outlined"
                        v-model.number="servicesInfo.price_options[index].buffer_time_type
                          "></v-select>
                      <v-select class="select-input" density="comfortable" label="Buffer Time" :items="timesItems"
                        item-value="value" item-title="title" variant="outlined" v-model.number="servicesInfo.price_options[index].buffer_time
                          " :disabled="servicesInfo.price_options[index].buffer_time_type ===
                            0
                            " :rules="[(v) => !!v || 'Buffer Time is required!']"></v-select>
                    </div>
                    <h5 class="mt-4 duration__">Pricing</h5>
                    <div class="input-container mtInput">
                      <v-select class="select-input" density="comfortable" label="Pricing Type*"
                        :items="PricingTypeItems" item-title="title" item-value="value" variant="outlined"
                        v-model="servicesInfo.price_options[index].price_type"
                        :rules="[(v) => !!v || 'Pricing Type is required!']"></v-select>
                      <v-text-field :prefix="businessState?.currency" inputmode="numeric" v-if="servicesInfo.price_options[index].price_type === 1 ||
                        servicesInfo.price_options[index].price_type === 2
                      " density="comfortable" class="details-input mmt-1" color="#002478" label="Price* ($)"
                        variant="outlined" v-model.number="servicesInfo.price_options[index].price"
                        :rules="[(v) => !!v || 'Price is required!']"></v-text-field>
                      <v-text-field v-else density="comfortable" class="details-input visible-hidden" color="#002478"
                        model-value="" label="Birth Date" variant="outlined"></v-text-field>
                    </div>
                    <div class="input-container mtInput" v-if="servicesInfo.price_options.length > 1">
                      <v-text-field density="comfortable" class="details-input" color="#002478"
                        label="Price Option Name*" variant="outlined" v-model="servicesInfo.price_options[index].name"
                        :rules="[(v) => !!v || 'Price Option Name is required!']"></v-text-field>
                      <v-text-field density="comfortable" class="details-input visible-hidden"
                        variant="outlined"></v-text-field>
                    </div>
                    <div class="text-right" v-if="selectedStaffs.length > 1">
                      <v-btn class="btn-border mt-4" @click="priceModalOpenHandler(index)">
                        <v-icon v-if="servicesInfo.price_options[index]
                          .advance_price_options?.length
                        " icon="mdi-pencil" size="18" color="#002478"></v-icon>
                        <span class="btn-border-text">Advance Pricing Option</span>
                      </v-btn>
                    </div>
                  </div>
                  <div class="option-btn" @click="duplicateForm">
                    <v-icon>mdi-plus-circle-outline</v-icon>
                    <span>ADD PRICING OPTION</span>
                  </div>
                </div>
              </div>
            </v-card>
          </div>
          <div class="content-container">
            <div class="info-left">
              <h5>Settings</h5>
              <p class="serA-para">
                Enable resources required for the service. Enable online
                bookings, choose who the service is available for.
              </p>
            </div>
            <v-card class="input-card" :style="isMobile && 'margin-bottom:5rem'"
              style="box-shadow: var(--shadow) !important;">
              <div class="d-flex align-center mb-4 checkbox_container toggled-item">
                <h5 class="mr-4 font-color tax">Enable online booking</h5>
                <v-switch inset v-model="servicesInfo.enable_online_booking" :true-value="1" :false-value="0"
                  color="#00be70" class="custom-switch"></v-switch>
              </div>

              <div class="d-flex align-center mb-4 checkbox_container toggled-item">
                <h5 class="mr-4 font-color tax">Charge Tax</h5>
                <v-switch inset v-model="servicesInfo.charge_tax" :true-value="1" :false-value="0" color="#00be70"
                  class="custom-switch"></v-switch>
              </div>
              <div class="d-flex align-center checkbox_container toggled-item">
                <h5 class="mr-4 font-color tax">Resources</h5>
                <div class="resources-edit-box">
                  <v-switch inset v-model="servicesInfo.has_resource_enable" :true-value="1" :false-value="0"
                    color="#00be70" class="custom-switch" @change="hasResourceEnableHandle"></v-switch>
                  <div class="edit-box" v-if="servicesInfo.resources.length">
                    <div @click="showResource = 0" v-ripple class="edit-btn edit-btn-fixes">
                      <v-icon icon="mdi-pencil" size="18" color="#002478"></v-icon>
                      <span class="Edit-btn"> Edit Resource ({{ servicesInfo.resources.length }})</span>
                    </div>
                  </div>
                </div>
              </div>
            </v-card>
          </div>
        </div>
      </div>
      <StickyBottom rightText="Save" />
      <template v-if="storeStaff?.isOpen">
        <StaffModal @getSelectedStaffEmit="getSelectedStaffEmit" :filteredStaffs="filteredStaffs"
          :existedStaffs="selectedStaffs" :locations="servicesInfo.locations" />
      </template>
      <ResourceModal v-if="showResource === 0 || showResource === 1" :allResources="resourceList"
        :existResource="servicesInfo.resources" @disableModal="
          showResource === 0 ? (servicesInfo.has_resource_enable = 0) : '';
        showResource = -1;
        " @getSelectedResourceEmit="updateResource" />
      <div style="z-index: 1" class="side-bar-container advance-pricing-sidebar"
        v-if="isPriceModalOpen && advancePriceOptionValue">
        <v-card>
          <div class="sidebar-header">
            <v-icon icon="mdi-arrow-left" size="24" color="#566A7F"
              @click="isPriceModalOpen = !isPriceModalOpen"></v-icon>
            <p class="card-title-text card-tittle">Price By Team Member</p>
            <p></p>
          </div>
          <h4 class="text-center card-sub-tittle">
            Add the pricing option for each team member
          </h4>
          <h2 class="sidebar-card-main pt-6" v-if="!selectedStaffs.length">
            Please Select Staff First!
          </h2>
          <div class="sidebar-card-main pt-6" v-else>
            <div class="list_hight" v-for="(staff, index) in selectedStaffs" :key="staff.id">
              <div class="staff-list d-flex align-center">
                <div class="staff_name">
                  <img v-if="staff.photo" :src="staff.photo" width="50" height="50" alt="" />
                  <h1 class="staff-img-bg" v-if="staff.name">
                    {{ staff.name[0] + " " }}
                  </h1>
                </div>
                <div class="staff-details">
                  <h4 class="staff-name" style="text-transform: capitalize;">{{ staff.name }}</h4>
                  <p class="staff-designation">{{ staff.designation }}</p>
                </div>
              </div>

              <div class="input-container duration_container">
                <v-select class="select-input" density="comfortable" label="Duration" color="#002478"
                  :items="timesItems" item-value="value" item-title="title" item-text="name" variant="outlined"
                  v-if="servicesInfo.price_options[0].has_processing_time === 0"
                  v-model="advancePriceOptionValue[index].duration"></v-select>
                <v-select class="select-input" density="comfortable" label="Setup Time*" color="#002478"
                  variant="outlined" v-if="servicesInfo.price_options[0].has_processing_time !== 0" :items="timesItems"
                  item-value="value" item-title="title" v-model="advancePriceOptionValue[index].setup_time"></v-select>
                <v-select class="select-input" density="comfortable" label="Processing Time*" color="#002478"
                  variant="outlined" v-if="servicesInfo.price_options[0].has_processing_time !== 0" :items="timesItems"
                  item-value="value" item-title="title"
                  v-model="advancePriceOptionValue[index].processing_time"></v-select>
                <v-select class="select-input" density="comfortable" label="Finish Time*" color="#002478"
                  variant="outlined" v-if="servicesInfo.price_options[0].has_processing_time !== 0" :items="timesItems"
                  item-value="value" item-title="title" v-model="advancePriceOptionValue[index].finish_time"></v-select>
                <v-select class="select-input" density="comfortable" label="Pricing Type" color="#002478"
                  :items="PricingTypeItems" item-title="title" item-value="value" variant="outlined"
                  v-model="advancePriceOptionValue[index].price_type"></v-select>
                <v-text-field :prefix="businessState?.currency" density="comfortable" color="#002478" label="Price"
                  variant="outlined" v-model="advancePriceOptionValue[index].price"></v-text-field>
              </div>
            </div>
          </div>
          <div class="select-service-btn-container both-btn">
            <v-btn class="btn-border" @click="priceModalCloseHandler">Cancel</v-btn>
            <v-btn class="btn-containined" @click="isPriceModalOpen = !isPriceModalOpen">Save</v-btn>
          </div>
        </v-card>
      </div>
    </div>
  </v-form>
</template>

<script setup>
import StaffModal from "@/modals/staffModal";
import ResourceModal from "@/modals/resourceModal";
import Header from "@/components/reusable/header.vue";
import MobileHeader from "@/components/reusable/mobile-header.vue";
import StickyBottom from "@/components/reusable/sticky-bottom.vue";
import Location from "@/components/reusable/location-container.vue";
import _ from "lodash";
import Croppie from 'croppie';
import 'croppie/croppie.css';
import "@vueup/vue-quill/dist/vue-quill.snow.css";
import useResource from "~/composables/useResource";
import { useStaffStore } from "@/store/staff";
import { useToasterStore } from "~/store/toaster";
import { QuillEditor } from "@vueup/vue-quill";
import { isMobileFun } from "@/utils/isMobile";

useHead({ title: "Service/Add Service" });

const isMobile = isMobileFun();
const router = useRouter();
const storeStaff = useStaffStore();
const { getStaff } = useStaff();
const { createService } = useService();
const { getResourceList } = useResource();
const { uploadmage } = useImageUpload();
const { getServiceCategoryWithServices } = useService();
const toasterStore = useToasterStore();

const showCroppie = ref(false);
const croppieInstance = ref(null);
const currentFileIndex = ref(null);
const businessState = ref('')
const isSubmitting = ref(false);
const isLoading = ref(false);
const serviceCategoryWithServices = ref([]);
const myQuillEditor = ref(null);
const staffs = ref([]);
const showLocationDiv = ref(true);
const filteredStaffs = ref([]);
const selectedStaffs = ref([]);
const resourceList = ref([]);
const isActive = ref(false);
const isPriceModalOpen = ref(false);
const optionIndex = ref(0);
const fileInput = ref(null);
const previewImage = ref([]);
const showResource = ref(-1);
const servicesInfo = ref({
  image: [],
  name: "",
  category_id: 0,
  description: "",
  status: 1,
  enable_online_booking: 0,
  charge_tax: 0,
  has_resource_enable: 0,
  resources: [],
  locations: [],
  staffs: [],
  price_options: [
    {
      name: "",
      has_processing_time: 0,
      duration: 30,
      setup_time: 20,
      processing_time: 20,
      finish_time: 20,
      buffer_time_type: 0,
      buffer_time: 0,
      price: 0,
      price_type: 1,
      advance_price_options: [],
    },
  ],
});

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
  placeholder: "Write service description here...",
  theme: "snow",
};

const bufferTimeTypeItems = [
  { title: "-", value: 0 },
  { title: "before", value: 1 },
  { title: "after", value: 2 },
  { title: "before & after", value: 3 },
];

const PricingTypeItems = [
  { title: "Fixed", value: 1 },
  { title: "Varies", value: 2 },
  { title: "No show", value: 3 },
  { title: "Free", value: 4 },
];

const timesItems = computed(() => {
  let items = [{ title: `Not set`, value: 0 }];
  for (let i = 5; i <= 240; i += 5) {
    items.push({ title: `${i} Min`, value: i });
  }
  for (let i = 270; i <= 480; i += 30) {
    items.push({ title: `${i} Min`, value: i });
  }
  return items;
});

const onUploadFilesHandler = (event) => {
  const target = event.target;
  const files = target.files;
  if (!files || !files[0]) return;

  const file = files[0];

  // Check if the file size exceeds 1 MB
  if (file.size > 1 * 1024 * 1024) {
    toasterStore.error({ text: `Large Image ${file.name}: Please upload images smaller than 1 MB.` });
    return;
  }

  const url = URL.createObjectURL(file);

  // Push the URL to previewImage array
  previewImage.value.push(url);

  // Store the original file in servicesInfo.value.image array
  servicesInfo.value.image.push(file);

  // Initialize Croppie with the uploaded image URL
  currentFileIndex.value = previewImage.value.length - 1;
  showCroppieFunc(currentFileIndex.value);
};

const initCroppie = (url) => {
  nextTick(() => {
    croppieInstance.value = new Croppie(document.getElementById('croppie'), {
      url: url,
      viewport: { width: 270, height: 212 },
      boundary: { width: '100%', height: '100%' },
    });
  });
};

const cropImage = () => {
  croppieInstance.value.result({
    type: 'blob',
    format: 'png',
    quality: 1,
  }).then((croppedBlob) => {
    const url = URL.createObjectURL(croppedBlob);

    // Convert the cropped Blob into a File object
    const file = new File([croppedBlob], `cropped_image_${currentFileIndex.value}.png`, { type: 'image/png' });

    previewImage.value[currentFileIndex.value] = url;
    servicesInfo.value.image.push(file);

    showCroppie.value = false;
    croppieInstance.value.destroy();
    croppieInstance.value = null;
  });
};

const showCroppieFunc = (index) => {
  currentFileIndex.value = index;
  showCroppie.value = true;
  initCroppie(previewImage.value[index]);
};

const cancelCroppie = () => {
  if (currentFileIndex.value !== null) {
    previewImage.value.splice(currentFileIndex.value, 1);
    servicesInfo.value.image.splice(currentFileIndex.value, 1);
    currentFileIndex.value = null;
  }
  showCroppie.value = false;
  if (croppieInstance.value) {
    croppieInstance.value.destroy();
    croppieInstance.value = null;
  }
};

const deleteImage = (index) => {
  if (index > -1) {
    previewImage.value.splice(index, 1);
    servicesInfo.value.image.splice(index, 1); // Remove the file from the image array as well
  }
};

const priceModalOpenHandler = (index) => {
  optionIndex.value = index;
  selectedStaffs.value.forEach((selectedStaff) => {
    const findedIndex = servicesInfo?.value?.price_options?.[
      index
    ]?.advance_price_options?.findIndex(
      (staff) => staff.staff_id === selectedStaff.id
    );

    if (findedIndex === -1) {
      servicesInfo.value.price_options[index].advance_price_options?.push({
        staff_id: selectedStaff.id,
        has_processing_time:
          servicesInfo.value.price_options[index].has_processing_time,
        duration: servicesInfo.value.price_options[index].duration,
        setup_time: servicesInfo.value.price_options[index].setup_time,
        processing_time:
          servicesInfo.value.price_options[index].processing_time,
        finish_time: servicesInfo.value.price_options[index].finish_time,
        price: servicesInfo.value.price_options[index].price,
        price_type: servicesInfo.value.price_options[index].price_type,
      });
    }
  });
  isPriceModalOpen.value = !isPriceModalOpen.value;
};

const priceModalCloseHandler = () => {
  isPriceModalOpen.value = !isPriceModalOpen.value;
  servicesInfo.value.price_options[optionIndex.value].advance_price_options =
    [];
};

const changeAboutText = (data) => {
  const finalHtml = data.value.querySelector(".ql-editor").innerHTML;
  servicesInfo.value.description = finalHtml;
};

const advancePriceOptionValue = computed(
  () => servicesInfo.value.price_options[optionIndex.value].advance_price_options
);

watch(
  () => servicesInfo.value.price_options[0].has_processing_time,
  () => {
    servicesInfo.value.price_options = servicesInfo.value.price_options.map(
      (option) => ({
        ...option,
        has_processing_time:
          servicesInfo.value.price_options[0].has_processing_time,
        duration: servicesInfo.value.price_options[0].duration,
        setup_time: servicesInfo.value.price_options[0].setup_time,
        processing_time: servicesInfo.value.price_options[0].processing_time,
        finish_time: servicesInfo.value.price_options[0].finish_time,
      })
    );
  }
);

const duplicateForm = () => {
  const clonedForm = {
    name: "",
    has_processing_time: servicesInfo.value.price_options[0].has_processing_time,
    duration: servicesInfo.value.price_options[0].duration,
    setup_time: servicesInfo.value.price_options[0].setup_time,
    processing_time: servicesInfo.value.price_options[0].processing_time,
    finish_time: servicesInfo.value.price_options[0].finish_time,
    buffer_time_type: servicesInfo.value.price_options[0].buffer_time_type,
    buffer_time: servicesInfo.value.price_options[0].buffer_time,
    price: servicesInfo.value.price_options[0].price,
    price_type: servicesInfo.value.price_options[0].price_type,
    advance_price_options: [],
  };
  servicesInfo.value.price_options.splice(
    servicesInfo.value.price_options.length,
    0,
    clonedForm
  );
  isActive.value = true;
};

const removeForm = (index) => {
  if (index >= servicesInfo.value.price_options.length) return;
  servicesInfo.value.price_options.splice(index, 1); // Remove the form at the specified index
};

const uploadImage = async (folder_name = 'service') => {
  if (servicesInfo.value.image.length > 0) {
    let images = [];
    servicesInfo.value.image.forEach(async (e, index) => {
      const formData = new FormData();
      formData.append('folder_name', 'service');
      formData.append('image', e);
      const { status, path } = await uploadmage(formData);
      if (status) {
        images.push(path);
        if (index === (servicesInfo.value.image.length - 1)) {
          servicesInfo.value.image = images;
          onSubmitHandler();
        }
      } else {
        toasterStore.error({ text: "Unable to save image" });
      }
    });
  } else {
    onSubmitHandler();
  }
}

const onSubmitHandler = async () => {
  isSubmitting.value = true;
  for (const priceOption of servicesInfo.value.price_options) {
    if (
      !servicesInfo.value.name ||
      !servicesInfo.value.category_id ||
      !(!priceOption.has_processing_time
        ? priceOption.duration
        : priceOption.setup_time &&
        priceOption.processing_time &&
        priceOption.finish_time) ||
      (priceOption.price_type < 2 && priceOption.price <= 0) ||
      (priceOption.buffer_time_type < 0 && priceOption.buffer_time <= 0) ||
      (servicesInfo.value.price_options.length > 1 && !priceOption.name)
    ) {
      toasterStore.error({ text: "Please Correct All Form Errors" });
      isSubmitting.value = false;
      return;
    }
  }

  if (!servicesInfo.value.locations.length) {
    toasterStore.error({ text: "At Least Select One Location" });
    isSubmitting.value = false;
    return;
  }

  if (!selectedStaffs.value.length) {
    toasterStore.error({ text: "At Least Select One Staff" });
    isSubmitting.value = false;
    return;
  }

  if (
    servicesInfo.value.has_resource_enable === 1 &&
    !servicesInfo.value.resources.length
  ) {
    toasterStore.error({ text: "At Least Select One Resource" });
    isSubmitting.value = false;
    return;
  }

  const { status, errors } = await createService({
    ...servicesInfo.value,
    staffs: selectedStaffs.value.map((staff) => staff.id),
    resources: servicesInfo.value.resources.map((resource) => resource.id),
  });
  if (status) {
    toasterStore.success({ text: "Service Created Successfully" });
    isSubmitting.value = false;
    router.back();
  } else {
    toasterStore.error({ text: errors });
    isSubmitting.value = false;
  }
  isSubmitting.value = false;
};

const onLocationIdHandler = (
  loc,
  isLocSelected
) => {
  servicesInfo.value.locations = loc;
  if (
    selectedStaffs.value &&
    selectedStaffs.value.length > 0 &&
    servicesInfo.value &&
    servicesInfo.value.locations
  ) {
    selectedStaffs.value = selectedStaffs.value.filter((staff) =>
      servicesInfo.value.locations.some((location) => location === staff.location_id)
    );
  }
  if (isLocSelected) {
    selectedStaffs.value = [];
    filteredStaffs.value = [];
  }
};

const showLocation = (ev) => {
  showLocationDiv.value = ev;
};

const hasResourceEnableHandle = () => {
  if (servicesInfo.value.resources.length) {
    servicesInfo.value.resources = [];
    servicesInfo.value.has_resource_enable = 0;
  }
  if (servicesInfo.value.has_resource_enable) {
    showResource.value = 0;
  }
};

const getSelectedStaffEmit = (staffs, staffIds) => {
  selectedStaffs.value = staffs.sort(
    (a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" })
  );
};

const modalStaffOpenHandler = (selectedStaffBol) => {
  if (staffs.value.length && servicesInfo.value.locations) {

    filteredStaffs.value = staffs.value.filter((item) => servicesInfo.value.locations.includes(parseInt(item.location_id)));
    if (!selectedStaffBol) {
      selectedStaffs.value = [];
    }
    storeStaff.open();
  }
};

const updateResource = (params) => {
  showResource.value = -1;
  servicesInfo.value.resources = [];
  params.forEach((e) => {
    const index = servicesInfo.value.resources.findIndex(
      (resource) => resource.id == e.id
    );
    if (index === -1) {
      servicesInfo.value.resources.push(e);
    }
  });
  if (servicesInfo?.value.resources?.length == 0) {
    servicesInfo.value.has_resource_enable = 0;
  }
};

onBeforeMount(async () => {
  const currency = localStorage.getItem("business")
  businessState.value = JSON.parse(currency || {})
  isLoading.value = !isLoading.value;
  const { data } = await getStaff();
  const { data: categoryWithServicesData } =
    await getServiceCategoryWithServices();
  const { data: resourcesData } = await getResourceList();
  isLoading.value = !isLoading.value;
  staffs.value = data;
  serviceCategoryWithServices.value = categoryWithServicesData;
  serviceCategoryWithServices.value?.unshift({
    id: 0,
    name: "select category",
  });
  resourceList.value = resourcesData;
});
</script>

<style scoped src="../../client/add-client/add-client.css" />
<style scoped src="../../staff/add-staff/add-staff.css" />
<style scoped src="../../setting/business-detail/business-detail.css" />
<style scoped src="./add-services.css" />
<style scoped src="../services.css" />
<style scoped>
.position-relative {
  display: flex;
  flex-direction: column;
}

:deep(.v-checkbox) {
  align-self: flex-start;
}

:deep(.v-checkbox .v-icon) {
  font-size: 28px;
}

.staff-img-bg {
  width: 3.125rem;
  height: 3.125rem;
  border-radius: 50%;
  border: 0.063rem solid #002478;
  text-align: center;
  line-height: 3.125rem;
  background-color: var(--primary-color);
  text-transform: uppercase;
  color: white;
  font-weight: 500;
  font-size: 1.6rem;
}

:deep(.custom-switch .v-switch__thumb) {
  color: white !important;
}

.card-tittle {
  font-size: var(--font-size-medium) !important;
  color: var(--primary-color) !important;
  font-weight: var(--font-weight-semibold) !important;
}

.card-sub-tittle {
  font-size: var(--font-size-small);
  font-weight: var(--font-weight-normal);
  color: var(--black-text-color);
  padding-left: 1rem;
}

.serA-para {
  color: var(--font-color);
  width: 19.063rem;
}

.active-checkBox-list {
  background-color: #eef3ff;
}

.active-checkBox-radio {
  background-color: #002478 !important;
}

.upl-text {
  font-weight: 500;
  font-size: 1.2rem;
  color: #AFADB6;
}

.checkBox-container {
  width: 1.8rem;
  height: 1.8rem;
  border: 0.1rem solid #002478;
  background-color: #fff;
  border-radius: 10rem;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 0.438rem !important;
}

.crop-box {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 10;
  height: 100%;
  width: 100%;
  background-color: #000;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex-direction: column;
  gap: 2rem
}

.button-box {
  display: flex;
  gap: 1.5rem;
}

.adjust-text {
  font-size: 2.4rem;
  color: white;
  font-weight: 400;
  letter-spacing: 2px;
}

.crop-showcase {
  height: 70vh;
  width: 95vw;
  position: relative;
  z-index: 10;
}

.action-cropper-buttons {
  position: relative;
  padding: 2rem 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  width: 90%;
}

.action-cropper-buttons button,
.action-cropper-buttons .button {
  background-color: white;
  flex: 1;
  padding: 1rem;
  font-size: 1.7rem;
  border-radius: 6px;
  cursor: pointer;
}

.resource-check-container {
  display: flex;
  align-items: center;
  column-gap: 1rem;
}

.active-staff-radio {
  background-color: #002478 !important;
}

.radio-container {
  width: 1.8rem;
  height: 1.8rem;
  border: 0.1rem solid #002478;
  background-color: #fff;
  border-radius: 10rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.upload {
  text-align: start !important;
}

.letter-container {
  width: 4rem;
  height: 4rem;
  border: 0.1rem solid #002478;
  border-radius: 10rem;
  display: flex;
  align-items: center;
  background-color: var(--primary-color);
  color: white;
  text-transform: uppercase;
  justify-content: center;
  margin: 0 auto;
  margin-bottom: 1rem;
}

.letter-container h1 {
  font-weight: 500 !important;
}

.upload-icon-container__ {
  display: flex;
  column-gap: 1.5rem;
}

.upload_icon {
  display: flex;
  flex-direction: column;
  align-items: center;
  border: 2px solid #002478;
  margin-bottom: 0 !important;
}

.uploaded-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  height: 85px;
  width: auto;
}

.uploaded-icon .delete-btn {
  cursor: pointer;
  position: absolute;
  top: 5px;
  right: 5px;
  height: 25px;
  width: 25px;
  border-radius: 6px;
  background-color: #fff;
  color: #ef0909;
  display: grid;
  place-items: center;
}

.upload-container___ {
  margin-top: 2rem;
  padding: 0.5rem 1rem;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  overflow-x: scroll;
}

.upImg {
  width: 10rem;
  height: 8.5rem;
  border: 3.5px solid #d2d2d2
}

.resources-edit-box {
  display: flex;
  flex: 1;
  justify-content: flex-end;
  gap: 20px;
}

:deep(.cr-slider) {
  padding-top: 0px;
  padding-bottom: 0px;
  background-color: white;
}

:deep(.v-selection-control--dirty .v-switch__track) {
  opacity: 1 !important
}

:deep(.custom-switch .v-selection-control) {
  display: flex;
  justify-content: flex-end;
}

.edit-box {
  display: flex;
  margin: 1.5rem 0;
}

.edit-btn-fixes {
  margin-left: 0px !important;
}

.toggled-item {
  width: 70% !important;
}

@media (max-width: 950px) {
  .card-container {
    height: calc(100vh - 6rem);
  }
}

@media (max-width:600px) {
  .adjust-text {
    font-size: 1.3rem;
  }

  .action-cropper-buttons button {
    padding: .6rem;
    font-size: 1.3rem;
  }

  .button-box {
    gap: 1rem;
  }

  .crop-box {
    padding-top: 5rem;
  }

  .upImg {
    height: 7rem;
    width: 7rem;
  }
}

@media (max-width:800px) {
  .toggled-item {
    width: 100% !important;
  }
}
</style>