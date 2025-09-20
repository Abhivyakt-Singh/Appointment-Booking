<template>
  <v-form class="main" @submit.prevent="uploadImage">
    <div v-if="isLoading">
      <div class="loader-container">
        <v-progress-circular color="#002478" indeterminate />
      </div>
    </div>
    <div v-else>
      <Header fromPage="Staff" title="Edit Staff" btnContained="Save" :toPage="backUrl" btnContainedType="sumbit"
        :isSubmitting="isSubmitting" :crossIcon="true" :headerBtnContain="true" />
      <MobileHeader title="Edit Staff" blank=" " fromPage="/staff" />

      <div class="card-container">
        <div class="card-main">
          <div class="content-container" style="position:relative;z-index: 10;">
            <div class="info-left none">
              <h5>Staff Basic Details</h5>
              <p class="staffE-para">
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
                <v-text-field density="comfortable" class="details-input" color="#002478" v-model.trim="staffInfo.phone"
                  label="Phone" variant="outlined"></v-text-field>
                <v-text-field density="comfortable" class="details-input" color="#002478" label="Email *"
                  variant="outlined" v-model.trim="staffInfo.email" v-if="parseInt(staffInfo.invited)"
                  :rules="[(v) => !!v || 'Email is required']"></v-text-field>
                <v-text-field density="comfortable" class="details-input" color="#002478" label="Email"
                  variant="outlined" v-model.trim="staffInfo.email" v-else></v-text-field>
              </div>
              <div class="input-container mtInput">
                <v-text-field density="comfortable" class="details-input" color="#002478"
                  v-model.trim="staffInfo.designation" label="Designation" variant="outlined"></v-text-field>
                <v-text-field density="comfortable" class="details-input" type="date" color="#002478"
                  v-model.trim="staffInfo.doj" label="Date of Joining" variant="outlined"></v-text-field>
              </div>
              <div class="input-container mtInput">
                <v-select class="select-input" density="comfortable" label="Permissions" color="#002478" :items="roles"
                  item-value="id" item-title="name" variant="outlined" v-model.number="staffInfo.role"></v-select>
                <v-text-field class="not-visible"></v-text-field>
              </div>
              <div>
                <div class=" mt-4 align-center help-box">
                  <div class="flex-usage">
                    <v-switch :false-value="0" :true-value="1" v-model.number="staffInfo.invited" hide-details inset
                      color="#00be70" class="custom-switch">
                      <template v-slot:label>
                        <p @mouseover="showPopup = true" @mouseleave="showPopup = false">
                          {{
                            invitedText === 0
                              ? "Invite Staff to make an online account"
                              : "Invite Again"
                          }}
                        </p>
                      </template>
                    </v-switch>
                  </div>
                  <div class="help-icon">
                    <v-icon size="22" class="cursor-pointer" @mouseenter="hover = true"
                      @mouseleave="hover = false">mdi-help-circle-outline</v-icon>
                    <div class="popover font-color" v-show="hover">
                      <p>
                        Send an invitation to the staff member to give them access to their Salonnz account. A message with the login details will be send to their email address.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </v-card>
          </div>
          <div class="content-container">
            <div class="info-left">
              <h5>Additional Information</h5>
              <p class="staffE-para">
                Staff member personal information are confidential and won't be
                shared with your clients.
              </p>
            </div>
            <v-card class="input-card" style="box-shadow: var(--shadow) !important;">
              <div class="input-container mtInput">
                <v-select class="select-input" density="comfortable" label="Gender" color="#002478" :items="[
                  { title: 'Male', value: '0' },
                  { title: 'Female', value: '1' },
                ]" variant="outlined" v-model="staffInfo.gender"></v-select>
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
                ]" variant="outlined" v-model="staffInfo.country" disabled="true"></v-select>
                <v-text-field density="comfortable" class="details-input" color="#002478" label="Address Line 1"
                  variant="outlined" v-model.trim="staffInfo.address_line_1"></v-text-field>
              </div>
              <div class="input-container mtInput">
                <v-text-field density="comfortable" class="details-input" color="#002478"
                  v-model.trim="staffInfo.address_line_2" label="Address Line 2" variant="outlined"
                  dense></v-text-field>
                <v-text-field density="comfortable" class="details-input" color="#002478" v-model.trim="staffInfo.city"
                  label="City" variant="outlined"></v-text-field>
              </div>
              <div class="input-container mtInput">
                <v-text-field density="comfortable" class="details-input" color="#002478" v-model.trim="staffInfo.state"
                  label="State/Province/Region" variant="outlined"></v-text-field>
                <v-text-field density="comfortable" class="details-input" color="#002478" v-model="staffInfo.zipcode"
                  label="Zip/Postal Code" variant="outlined"></v-text-field>
              </div>
              <div class="mtInput" style="height: 200px; padding-bottom: 50px">
                <QuillEditor ref="myQuillEditor" :options="globalOptions" @blur="changeAboutText" />
              </div>
            </v-card>
          </div>
          <div class="content-container">
            <div class="info-left">
              <h5>Location</h5>
              <p class="staffE-para">
                Choose the locations where this staff member works.
              </p>
            </div>
            <v-card class="input-card" style="box-shadow: var(--shadow) !important;">
              <Location @onLocationId="(id) => handleLocationChange(id)" :locId="staffInfo.location_id" />
            </v-card>
          </div>
          <div class="content-container">
            <div class="info-left">
              <h5>Assigned Services</h5>
              <p class="staffE-para">
                Edit the services this team member can offer
              </p>
            </div>
            <v-card class="input-card" style="box-shadow: var(--shadow) !important;">
              <div class="selected-services-container title selected-card">
                <h5>
                  Selected Services({{
                    selectedServices?.flatMap(({ services }) => services)
                      .length
                  }})
                </h5>
                <div v-ripple class="edit-btn" @click="store.open">
                  <v-icon icon="mdi-pencil" size="18" color="#002478"></v-icon>
                  <span class="Edit-btn"> Edit Service </span>
                </div>
              </div>
              <div class="search-service m-none">
                <v-icon icon="mdi-magnify" size="22" color="rgb(86, 106, 127)"></v-icon>
                <input placeholder="Search Services" />
              </div>
              <div v-if="!isMobile">
                <ServiceCards :isEditabled="true" :editData="selectedServices" />
              </div>
            </v-card>
          </div>
          <div class="content-container pb-5">
            <div class="info-left">
              <h5>Select Colour</h5>
              <p class="staffE-para">
                Choose a colour to see this team member appointment in the
                calendar:
              </p>
            </div>
            <v-card class="input-card" style="box-shadow: var(--shadow) !important;">
              <div class="selected-services-container title">
                <h5>Select Colour</h5>
              </div>
              <div class="select-color-container">
                <div class="color_select d-flex mt-8">
                  <label class="color_lable fcolor1 color1" :style="`background-color:${color}`"
                    v-for="(color, i) in colors" :key="i">
                    <input type="radio" name="radio" v-model.trim="staffInfo.color" :value="color"
                      :checked="color === staffInfo.color" />
                    <span class="checkmark"></span>
                  </label>
                </div>
              </div>
            </v-card>
          </div>
        </div>
      </div>
      <StickyBottom rightText="Save" />
      <template v-if="store.isOpen">
        <ServiceModal @getSelectedServicesEmit="getSelectedServicesEmit" :existedServices="selectedServices"
          :selectedLocationId="staffInfo.location_id" v-if="servicesWithCatData.length > 0" />
      </template>
      <ToastModal />
    </div>
  </v-form>
</template>

<script setup>
import Header from "@/components/reusable/header.vue";
import MobileHeader from "@/components/reusable/mobile-header.vue";
import StickyBottom from "@/components/reusable/sticky-bottom.vue";
import Location from "@/components/reusable/location-container.vue";
import ServiceCards from "@/components/service/service-cards.vue";
import ToastModal from "@/components/toast-modal";
import ServiceModal from "@/modals/serviceModal";
import Croppie from 'croppie';
import 'croppie/croppie.css';
import "@vueup/vue-quill/dist/vue-quill.snow.css";
import useRole from "@/composables/useRole";
import { IDelete } from "~/assets/svg/svgs";
import { QuillEditor } from "@vueup/vue-quill";
import { useToasterStore } from "@/store/toaster";
import { useServiceStore } from "@/store/service";
import { useLocationStore } from "@/store/location";
import { isMobileFun } from "@/utils/isMobile";

definePageMeta({ layout: false });
useHead({ title: "Staff/Edit Staff" });

const { getStaffById, updateStaff, updatedAssignedService } = useStaff();
const { getServiceCategoryWithServices } = useService();
const { getRoleNameList } = useRole();
const toasterStore = useToasterStore();
const locationStore = useLocationStore();
const { uploadmage } = useImageUpload();
const route = useRoute();
const isMobile = isMobileFun();
const { $router } = useNuxtApp();
const store = useServiceStore();
const showCroppie = ref(false);
const croppieInstance = ref(null);
const currentFileIndex = ref(null);
const preImage = ref('');
const selectedServices = ref([]);
const servicesWithCatData = ref([]);
const showPopup = ref(false);
const myQuillEditor = ref();
const roles = ref([]);
const previewImage = ref("");
let invitedText;
const isSubmitting = ref(false);
const staffInfo = ref({
  name: "",
  location_id: locationStore.locationId,
  email: "",
  phone: "",
  doj: "",
  designation: "",
  image: "",
  role: 1,
  isInvite: 0,
  gender: 0,
  dob: "",
  address_line_1: "",
  address_line_2: "",
  city: "",
  state: "",
  country: 0,
  zipcode: "",
  color: "#FF9CBB",
  invited: 0,
  about: "",
});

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

const backUrl = computed(() => `/staff?selected_id=${staffInfo.value?.id}`);

const getSelectedServicesEmit = async (services, servicesIds) => {
  staffInfo.value.services = servicesIds;
  selectedServices.value = services;
};

const handleLocationChange = (locId) => {
  if (staffInfo?.value?.location_id !== locId) {
    staffInfo.value.location_id = locId;
    selectedServices.value = [];
  }
};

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
const changeAboutText = (data) => {
  staffInfo.value.about = data.value.innerHTML;
};

const uploadImage = async (folder_name = 'staff') => {
  if (staffInfo.value.image != preImage.value) {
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
    onSubmitHandler(preImage.value);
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
    staffInfo.value.invited == 1 &&
    (!staffInfo.value.email || staffInfo.value.email == "")
  ) {
    toasterStore.error({ text: "Email is not required" });
    isSubmitting.value = false;
    return;
  }

  //Email Validation
  let validRegex =
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
  if (
    staffInfo.value.email != null &&
    staffInfo.value.email != "" &&
    !staffInfo.value.email.match(validRegex)
  ) {
    toasterStore.error({ text: "Email Is Not Valid" });
    isSubmitting.value = false;
    return;
  }

  //Mobile Validation
  let mobileRegex = /^\d{10}$/;
  if (
    staffInfo.value.phone != null &&
    staffInfo.value.phone != "" &&
    !staffInfo.value.phone.match(mobileRegex)
  ) {
    toasterStore.error({ text: "Mobile Number Is Not Valid" });
    isSubmitting.value = false;
    return;
  }

  if (!selectedServices.value.length) {
    toasterStore.error({ text: "At Least Select One Service" });
    isSubmitting.value = false;
    return;
  }

  staffInfo.value.country = staffInfo.value.country.toString();
  const { status } = await updateStaff({
    ...staffInfo.value,
    staff_id: route.params.id,
    isInvite: staffInfo.value.invited === 1 ? 1 : 0,
    image: path,
  });

  if (status) {
    toasterStore.success({ text: "Staff Updated Successfully" });
    isSubmitting.value = false;
    $router.back();
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
    isSubmitting.value = false;
  }
  staffInfo.value.country = parseInt(staffInfo.value.country) ?? 0;
  isSubmitting.value = false;
};

const isLoading = ref(false);
onBeforeMount(async () => {
  isLoading.value = true;
  const { data } = await getStaffById(route?.params?.id);
  const { data: rolesData } = await getRoleNameList();
  const { data: output } = await getServiceCategoryWithServices();
  isLoading.value = false;
  staffInfo.value = { ...data, location_id: parseInt(data.location_id) };
  previewImage.value = staffInfo.value.image;
  preImage.value = staffInfo.value.image;
  staffInfo.value.role = parseInt(data?.role);
  staffInfo.value.country = parseInt(data.country) ?? 0;
  roles.value = rolesData;
  servicesWithCatData.value = output;
  selectedServices.value = servicesWithCatData.value.reduce((result, item) => {
    const filteredServices = item.services.filter(({ staffs }) =>
      staffs.some(({ id }) => id === data?.id)
    );
    if (filteredServices.length > 0) {
      result.push({
        ...item,
        services: filteredServices,
      });
    }

    return result;
  }, []);
  invitedText = staffInfo.value.invited;
  staffInfo.value.invited = 0;
  let staffServices = [];
  staffInfo.value.services.forEach(ser => {
    staffServices.push(ser.id);
  });
  staffInfo.value.services = staffServices;
  myQuillEditor.value.setHTML(staffInfo.value.about);
});
const hover = ref(false);
</script>

<style scoped src="../../client/add-client/add-client.css" />
<style scoped src="../add-staff/add-staff.css" />
<style scoped>
.comment {
  font-size: 2rem;
}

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

.invite-btn {
  color: var(--blue-font);
  border-color: var(--blue-font);
}

.popover p {
  font-size: 1.2rem;
  font-weight: 400;
  color: #002478;
}

.help-icon i {
  color: var(--font-color);
}

.popover {
  background-color: #f8f8ff;
  padding: 1.2rem 1rem;
  border-radius: 15px 15px 15px 0;
  box-shadow: 0px 1px 16px 0px rgba(0, 0, 0, 0.25);
  position: absolute;
  right: 12rem;
  bottom: 5rem;
  z-index: 1202;
  width: 18rem;
}

:deep(.v-radio-group .v-selection-control .v-label),
:deep(.v-switch .v-label) {
  font-size: var(--font-size-small) !important;
  font-weight: var(--font-weight-medium) !important;
  opacity: 1 !important;
  color: var(--primary-color) !important;
}

.help-box {
  display: grid;
  grid-template-columns: 2fr 2fr;
}

@media (max-width: 950px) {
  .tool-tip-popup {
    left: 36% !important;
    width: 17rem !important;
  }

  .tool-tip-popup p {
    font-size: 1rem;
  }

  .staffE-para {
    width: 100% !important;
  }

  .selected-card {
    padding: 0.8rem.0.5rem;
  }

  .card-container {
    height: calc(100vh - 7rem) !important;
  }

  .help-box {
    grid-template-columns: 4fr 2fr;
  }

  .popover {
    right: 9rem;
    border-radius: 15px 15px 0 15px;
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