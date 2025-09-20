<template>
  <v-form class="main" @submit.prevent="uploadImage">
    <div v-if="isLoading">
      <div class="loader-container">
        <v-progress-circular color="#002478" indeterminate />
      </div>
    </div>
    <div v-else>
      <Header fromPage="Staff" title="Add Staff" btnContained="Add" btnContainedType="submit" toPage="/staff"
        :isSubmitting="isSubmitting" :crossIcon="true" :headerBtnContain="true" />
      <MobileHeader :title="mobileTitle" fromPage="/staff" blank=" " />
      <div class="card-container">
        <div class="card-main">
          <div class="content-container" style="position:relative;z-index: 10;">
            <div class="info-left none">
              <h5>Staff Basic Details</h5>
              <p class="staff-para">
                The SMS number and email address will be used for client
                reminders
              </p>
            </div>
            <v-card class="input-card" style="box-shadow: var(--shadow) !important;">

              <div class="avatar-container">

                <v-avatar class="profile-img " @click="$refs.fileInput.click()" v-if="!previewImage">
                  <input style="display: none" ref="fileInput" type="file" name="file-upload" accept="image/*"
                    @change="onUploadFilesHandler" />
                  <img class="avatar-img" src="" />
                  <div class="upload-text"></div>
                  <div class="plus-container_">
                    <v-icon icon="mdi-plus" size="14" color="#fff"></v-icon>
                  </div>
                </v-avatar>

                <div v-if="showCroppie" class="crop-box">
                  <div class="action-cropper-buttons">
                    <div class="adjust-text">Adjust Photos</div>
                    <div class="button-box">
                      <div class="button" @click="cancelCroppie">
                        <v-icon icon="mdi-delete-outline" size="22" color="#ef0909"></v-icon>
                      </div>
                      <div class="button" @click.stop="cropImage">Continue</div>
                    </div>
                  </div>
                  <div class="crop-showcase">
                    <div id="croppie"></div>
                  </div>
                </div>
                <v-avatar class="activeprofile-img" v-if="previewImage">
                  <img :src="previewImage" alt="" class="avatar-img" />
                  <div class="activedelete-btn" @click="previewImage = ''" v-html="IDelete" />
                </v-avatar>
              </div>
              <div class="input-container">
                <v-text-field class="details-input" density="comfortable" color="#002478" label="Name*"
                  variant="outlined" v-model.trim="staffInfo.name" :rules="[(v) => !!v || 'Name is required']">
                  <template v-slot:label>
                    <span>
                      Name
                      <span class="asterisk">*</span>
                    </span>
                  </template>
                </v-text-field>
              </div>
              <div class="input-container mtInput">
                <v-text-field density="comfortable" class="details-input" color="#002478" label="Phone"
                  inputmode="numeric" variant="outlined" v-model.trim="staffInfo.phone"></v-text-field>
                <v-text-field v-if="staffInfo.isInvite" density="comfortable" class="details-input" color="#002478"
                  label="Email *" variant="outlined" v-model.trim="staffInfo.email"
                  :rules="[(v) => !!v || 'Email is required']"></v-text-field>
                <v-text-field v-else density="comfortable" class="details-input" color="#002478" label="Email"
                  variant="outlined" v-model.trim="staffInfo.email"></v-text-field>
              </div>
              <div class="input-container mtInput">
                <v-text-field density="comfortable" class="details-input" color="#002478"
                  v-model.trim="staffInfo.designation" label="Designation" variant="outlined"></v-text-field>
                <v-text-field type="date" density="comfortable" class="details-input" color="#002478"
                  v-model.trim="staffInfo.doj" label="Date of Joining" variant="outlined"></v-text-field>
              </div>
              <div class="input-container mtInput">
                <v-select class="select-input" density="comfortable" label="Permissions" color="#002478" :items="roles"
                  item-value="id" item-title="name" variant="outlined" v-model.number="staffInfo.role"></v-select>

                <v-text-field class="not-visible"></v-text-field>
              </div>
              <div class="flex-usage">
                <v-switch :false-value="0" :true-value="1" v-model.number="staffInfo.isInvite" hide-details inset
                  color="#00be70" class="custom-switch">
                  <template v-slot:label>
                    <p>
                      Invite Staff to make an online account.
                    </p>
                  </template>
                </v-switch>
                <p class="paddingleft">
                  We'll send them a link to download the Elite app so that they
                  can start managing their calendar.
                </p>
              </div>
            </v-card>
          </div>
          <div class="content-container">
            <div class="info-left">
              <h5>Additional Information</h5>
              <p class="staff-para">
                Staff member personal information are confidential and won't be
                shared with your clients.
              </p>
            </div>
            <v-card class="input-card" style="box-shadow: var(--shadow) !important;">
              <div class="input-container mtInput">
                <v-select class="select-input" density="comfortable" label="Gender" color="#002478" :items="[
                  { title: 'Male', value: 0 },
                  { title: 'Female', value: 1 },
                ]" variant="outlined" v-model.number="staffInfo.gender"></v-select>
                <v-text-field type="date" density="comfortable" class="details-input" color="#002478"
                  v-model.trim="staffInfo.dob" label="Birth Date" variant="outlined"></v-text-field>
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
                ]" variant="outlined" disabled="true" v-model.number="staffInfo.country"></v-select>
                <v-text-field density="comfortable" class="details-input" color="#002478" label="Address Line 1"
                  variant="outlined" v-model.trim="staffInfo.address_line_1"></v-text-field>
              </div>
              <div class="input-container mtInput">
                <v-text-field density="comfortable" class="details-input" color="#002478" label="Address Line 2"
                  variant="outlined" dense v-model.trim="staffInfo.address_line_2"></v-text-field>
                <v-text-field density="comfortable" class="details-input" color="#002478" label="City"
                  variant="outlined" v-model.trim="staffInfo.city"></v-text-field>
              </div>
              <div class="input-container mtInput">
                <v-text-field density="comfortable" class="details-input" color="#002478" label="State/Province/Region"
                  variant="outlined" v-model.trim="staffInfo.state"></v-text-field>
                <v-text-field density="comfortable" class="details-input" color="#002478" inputmode="numeric"
                  label="Zip/Postal Code" variant="outlined" v-model="staffInfo.zipcode"></v-text-field>
              </div>
              <div class="mtInput" style="height: 200px; padding-bottom: 50px">
                <QuillEditor ref="myQuillEditor" :options="globalOptions" @blur="changeAboutText" />
              </div>
            </v-card>
          </div>
          <div class="content-container" v-if="services.length">
            <div class="info-left">
              <h5>Location</h5>
              <p class="staff-para">
                Choose the locations where this staff member works.
              </p>
            </div>
            <v-card class="input-card" style="box-shadow: var(--shadow) !important;">
              <Location @onLocationId="(id) => handleLocationChange(id)" />
            </v-card>
          </div>
          <div class="content-container">
            <div class="info-left">
              <h5>Assigned Services</h5>
              <p class="staff-para">
                Add the services this team member can offer
              </p>
            </div>
            <v-card class="input-card" style="box-shadow: var(--shadow) !important;">
              <div class="selected-services-container title">
                <h5>
                  Selected Services({{
                    selectedServices?.flatMap(({ services }) => services)
                      .length
                  }})
                </h5>
                <div v-ripple class="edit-btn" v-if="selectedServices.length" @click="store.open">
                  <v-icon icon="mdi-pencil" size="18" color="#002478"></v-icon>
                  <span class="Edit-btn"> Edit Service </span>
                </div>
              </div>
              <div class="search-service m-none">
                <v-icon icon="mdi-magnify" size="22" color="rgb(86, 106, 127)"></v-icon>
                <input placeholder="Search Services" />
              </div>
              <div v-if="selectedServices.length" class="hide-mobile">
                <ServiceCards :data="selectedServices" />
              </div>
              <div v-else>
                <AddServices @click="store.open" />
              </div>
            </v-card>
          </div>
          <div class="content-container pb-5">
            <div class="info-left">
              <h5>Select Colour</h5>
              <p class="staff-para staff-para-cal">
                Choose a colour to see this team member appointment in the
                calendar:
              </p>
            </div>
            <v-card class="input-card add-staff-color-card" style="box-shadow: var(--shadow) !important;">
              <div class="selected-services-container title">
                <h5>Select Colour</h5>
              </div>
              <div class="select-color-container">
                <div class="color_select d-flex mt-8 add-staff-color-select">
                  <label class="color_lable fcolor1 color1" :style="`background-color:${color}`"
                    v-for="(color, i) in colors" :key="i">
                    <input type="radio" name="radio" v-model.trim="staffInfo.color" :value="color" :checked="i === 0" />
                    <span class="checkmark"></span>
                  </label>
                </div>
              </div>
            </v-card>
          </div>
        </div>
      </div>
      <StickyBottom rightText="Add" />
      <template v-if="store.isOpen">
        <ServiceModal @getSelectedServicesEmit="getSelectedServicesEmit" :existedServices="selectedServices"
          :selectedLocationId="staffInfo.location_id" v-if="services.length > 0" />
      </template>
    </div>
  </v-form>
</template>

<script setup>
import ServiceModal from "@/modals/serviceModal";
import Header from "@/components/reusable/header.vue";
import MobileHeader from "@/components/reusable/mobile-header.vue";
import StickyBottom from "@/components/reusable/sticky-bottom.vue";
import Location from "@/components/reusable/location-container.vue";
import ServiceCards from "@/components/service/service-cards.vue";
import AddServices from "@/components/service/add-services.vue";
import Croppie from 'croppie';
import 'croppie/croppie.css';
import "@vueup/vue-quill/dist/vue-quill.snow.css";
import { IDelete } from "~/assets/svg/svgs";
import { useServiceStore } from "@/store/service";
import { useToasterStore } from "@/store/toaster";
import { useLocationStore } from "@/store/location";
import { QuillEditor } from "@vueup/vue-quill";

useHead({ title: "Staff/Add Staff" });

const store = useServiceStore();
const { createStaff } = useStaff();
const { getService } = useService();
const { getRoleList } = useRole();
const { uploadmage } = useImageUpload();
const toasterStore = useToasterStore();
const locationStore = useLocationStore();
const { $router } = useNuxtApp();

const showCroppie = ref(false);
const croppieInstance = ref(null);
const currentFileIndex = ref(null);
const mobileTitle = ref("Add Staff");
const isLoading = ref(false);
const myQuillEditor = ref();
const roles = ref([]);
const services = ref([]);
const previewImage = ref("");
const selectedServices = ref([]);
const isSubmitting = ref(false);
const staffInfo = ref({
  name: "",
  location_id: 1,
  email: "",
  phone: "",
  doj: "",
  designation: "",
  image: "",
  role: 3,
  isInvite: 0,
  gender: 0,
  dob: "",
  address_line_1: "",
  address_line_2: "",
  city: "",
  state: "",
  country: 0,
  zipcode: "",
  color: "#FB60BB",
  about: "",
  services: [],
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
  placeholder: "About",
  theme: "snow",
};

const colors = ref([
  '#FBD4D4',
  '#E5FFC9',
  '#FFFBD7',
  '#FED5ED',
  '#DDFFD6',
  '#FFEAD1',
  '#D1FBFF',
  '#E4DFFF',
  '#DAE1F0',
  '#D2E3FF',
  '#FFD4F1',
  '#F3D9FF'
]);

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
  previewImage.value = url;
  staffInfo.value.image = file;
  currentFileIndex.value = previewImage.value.length - 1;
  showCroppieFunc(currentFileIndex.value);
};
const initCroppie = (url) => {
  nextTick(() => {
    croppieInstance.value = new Croppie(document.getElementById('croppie'), {
      url: url,
      viewport: { width: 350, height: 350, type: 'circle' },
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
    const file = new File([croppedBlob], `cropped_image_${currentFileIndex.value}.png`, { type: 'image/png' });

    previewImage.value = url; // Update the previewImage with the cropped image URL
    staffInfo.value.image = file
    showCroppie.value = false;
    croppieInstance.value.destroy();
    croppieInstance.value = null;
  });
};

const cancelCroppie = () => {
  if (currentFileIndex.value !== null) {
    // Remove the current image from previewImage and servicesInfo.value.image
    previewImage.value = '';
    currentFileIndex.value = null;
  }
  showCroppie.value = false;
  if (croppieInstance.value) {
    croppieInstance.value.destroy();
    croppieInstance.value = null;
  }
};

const showCroppieFunc = (index) => {
  currentFileIndex.value = index;
  showCroppie.value = true;
  initCroppie(previewImage.value);
};

const getSelectedServicesEmit = (services, servicesIds) => {
  selectedServices.value = services;
  staffInfo.value.services = servicesIds;
};

const handleLocationChange = (locId) => {
  if (staffInfo?.value?.location_id !== locId) {
    staffInfo.value.location_id = locId;
    selectedServices.value = [];
  }
};

const changeAboutText = (data) => {
  staffInfo.value.about = data.value.innerHTML;
};

const uploadImage = async (folder_name = 'staff') => {
  if (staffInfo.value.image != '') {
    const formData = new FormData();
    formData.append('folder_name', folder_name);
    formData.append('image', staffInfo.value.image);
    const { status, path } = await uploadmage(formData);
    if (status) {
      onSubmitHandler(path);
    } else {
      toasterStore.error({ text: "Unable to save image" });
    }
  } else {
    onSubmitHandler('');
  }
}

const onSubmitHandler = async (path) => {
  isSubmitting.value = true;
  if (!staffInfo.value.name) {
    toasterStore.error({ text: "Please Correct All Form Errors" });
    isSubmitting.value = false;
    return;
  }

  if (
    staffInfo.value.isInvite == 1 &&
    (!staffInfo.value.email || staffInfo.value.email == "")
  ) {
    toasterStore.error({ text: "Email is required" });
    isSubmitting.value = false;
    return;
  }

  //Email Validation
  let validRegex =
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
  if (staffInfo.value.email != "" && !staffInfo.value.email.match(validRegex)) {
    toasterStore.error({ text: "Email Is Not Valid" });
    isSubmitting.value = false;
    return;
  }

  //Mobile Validation
  let mobileRegex = /^\d{10}$/;
  if (
    staffInfo.value.phone != "" &&
    !staffInfo.value.phone.match(mobileRegex)
  ) {
    toasterStore.error({ text: "Mobile Number Is Not Valid" });
    isSubmitting.value = false;
    return;
  }

  if (!staffInfo.value.services.length) {
    toasterStore.error({ text: "At Least Select One Service" });
    isSubmitting.value = false;
    return;
  }

  staffInfo.value.country = staffInfo.value.country.toString();
  const { status } = await createStaff({
    ...staffInfo.value,
    image: path,
  });
  if (status) {
    toasterStore.success({ text: "Staff Created Successfully" });
    isSubmitting.value = false;
    $router.back();
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
    isSubmitting.value = false;
  }
  isSubmitting.value = false;
};

const updateCountryFromLocation = () => {
  if (locationStore.locations.length > 0) {
    // Find location with ID 1 from all locations in the store
    const location = locationStore.locations.find(loc => loc.id === 1);
    if (location) {
      staffInfo.value.country = parseInt(location.country) ?? 0;
    }
  }
};

watch(() => locationStore.locations, () => {
  updateCountryFromLocation();
}, { immediate: true });

onBeforeMount(async () => {
  isLoading.value = true;
  // If locations aren't already loaded, fetch them
  if (locationStore.locations.length === 0) {
    locationStore.fetchGlobalLocations();
  } else {
    // If locations are already loaded, update country immediately
    updateCountryFromLocation();
  }
  const { data } = await getService();
  const { data: rolesData } = await getRoleList();
  services.value = data;
  roles.value = rolesData;
  isLoading.value = false;
});

onUnmounted(() => {
  if (previewImage.value) {
    URL.revokeObjectURL(previewImage.value);
  }
});
</script>

<style scoped src="../../client/add-client/add-client.css" />
<style scoped src="./add-staff.css" />
<style scoped>
:deep(.custom-switch .v-switch__thumb) {
  color: white !important;
}

:deep(.v-radio-group .v-selection-control .v-label),
:deep(.v-switch .v-label) {
  font-size: var(--font-size-small) !important;
  font-weight: var(--font-weight-medium) !important;
  opacity: 1 !important;
  color: var(--primary-color) !important;
}

.flex-usage {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

@media (max-width: 950px) {
  .add-staff-color-select {
    display: grid !important;
    grid-template-columns: repeat(6, 1fr);
    grid-template-rows: 2;
    justify-content: space-between !important;
    flex: 1;
    row-gap: 0.5rem;
  }

  .paddingleft {
    padding-left: 5.2rem;
  }

  .card-container {
    height: calc(100vh - 7rem) !important;
  }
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

:deep(.cr-slider) {
  padding-top: 0px;
  padding-bottom: 0px;
  background-color: white;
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
</style>