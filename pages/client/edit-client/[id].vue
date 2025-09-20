<template>
  <v-form class="main" @submit.prevent="onSubmitHandler">
    <!-- Loader while fetching client details -->
    <div v-if="isLoading">
      <div class="loader-container">
        <v-progress-circular color="#002478" indeterminate />
      </div>
    </div>

    <!-- Main content when loaded -->
    <div v-else>
      <!-- Desktop header component -->
      <Header fromPage="Client" title="Edit Client" btnContained="Save" :toPage="url || '/client'"
        btnContainedType="sumbit" :isSubmitting="isSubmitting" :crossIcon="true" :headerBtnContain="true" />

      <!-- Mobile header component -->
      <MobileHeader :stateBack="true" v-on:update-child="UpdateClientBack" title="Edit Client" blank_end=" " />

      <!-- Main card container -->
      <div class="card-container">
        <div class="card-main">
          <!-- Basic client details section -->
          <div class="content-container" style="position: relative;z-index: 10;">
            <div class="info-left none">
              <h5>Client Basic Details</h5>
              <p class="client-para">
                The SMS number and email address will be used for client reminders
              </p>
            </div>

            <!-- Client details input card -->
            <v-card class="input-card">
              <!-- Profile image upload section -->
              <div class="avatar-container">
                <!-- Default avatar with upload trigger -->
                <v-avatar class="profile-img" @click="$refs.fileInput.click()" v-if="!previewImage">
                  <input style="display: none" ref="fileInput" type="file" name="file-upload" accept="image/*"
                    @change="onUploadFilesHandler" />
                  <img class="avatar-img" src="" />
                  <div class="upload-text" />
                  <div class="plus-container_">
                    <v-icon icon="mdi-plus" size="14" color="#fff" />
                  </div>
                </v-avatar>

                <!-- Image cropping interface -->
                <div v-if="showCroppie" class="crop-box">
                  <div class="action-cropper-buttons">
                    <div class="adjust-text">Adjust Photos</div>
                    <div class="button-box">
                      <div class="button" @click="cancelCroppie">
                        <v-icon icon="mdi-delete-outline" size="22" color="#ef0909" />
                      </div>
                      <div class="button" @click.stop="cropImage">Continue</div>
                    </div>
                  </div>
                  <div class="crop-showcase">
                    <div id="croppie" />
                  </div>
                </div>

                <!-- Active profile image display -->
                <v-avatar class="activeprofile-img" v-if="previewImage">
                  <img :src="previewImage" alt="" class="avatar-img" />
                  <!-- Delete profile button -->
                  <div class="activedelete-btn" @click="deleteImg" v-html="IDelete" />
                </v-avatar>
              </div>

              <!-- Basic information input fields -->
              <div class="input-container">
                <!-- Name fields -->
                <v-text-field class="details-input" density="comfortable" color="#8E8C8CF0"
                  v-model.trim="customerInfo.fname" :rules="[(v) => !!v || 'First Name is required']"
                  label="First Name*" variant="outlined" />
                <v-text-field density="comfortable" class="details-input" color="#8E8C8CF0" label="Last Name*"
                  variant="outlined" v-model.trim="customerInfo.lname"
                  :rules="[(v) => !!v || 'Last Name is required']" />
              </div>

              <!-- Contact information fields -->
              <div class="input-container mtInput">
                <v-text-field density="comfortable" class="details-input" color="#8E8C8CF0" label="Phone"
                  variant="outlined" v-model.trim="customerInfo.phone" />
                <v-text-field density="comfortable" class="details-input" color="#002478" label="Email *"
                  variant="outlined" v-model.trim="customerInfo.email" />
              </div>

              <!-- Online account invitation toggle -->
              <div class="flex-usage">
                <v-switch :false-value="0" :true-value="1" v-model.number="customerInfo.isInvite" hide-details inset
                  color="#00be70" class="custom-switch">
                  <template v-slot:label>
                    <p class="input__label">
                      Invite Client to make an online account.
                    </p>
                  </template>
                </v-switch>
                <p class="subText__" style="margin-top: -0.5rem">
                  We'll send them a link to download the Salonnz app so that
                  they can start managing their calendar.
                </p>
              </div>
            </v-card>
          </div>

          <div class="content-container">
            <div class="info-left">
              <h5>Additional Information</h5>
              <p class="client-para">
                Client’s personal information are confidential and won't be shared with anyone.
              </p>
            </div>
            <v-card class="input-card">
              <div class="input-container mtInput">
                <v-select class="select-input" density="comfortable" label="Gender" :items="[
                  { title: 'Male', value: 0 },
                  { title: 'Female', value: 1 },
                ]" variant="outlined" v-model="customerInfo.gender" />
                <v-text-field density="comfortable" class="details-input" color="#8E8C8CF0" v-model="customerInfo.dob"
                  label="Birth Date" variant="outlined" type="date" />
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
                ]" variant="outlined" v-model="customerInfo.country" />
                <v-text-field density="comfortable" class="details-input" color="#8E8C8CF0" label="Address Line 1"
                  variant="outlined" v-model.trim="customerInfo.address_line_1" />
              </div>
              <div class="input-container mtInput">
                <v-text-field density="comfortable" class="details-input" color="#8E8C8CF0"
                  v-model.trim="customerInfo.address_line_2" label="Address Line 2" variant="outlined" dense />
                <v-text-field density="comfortable" class="details-input" color="#8E8C8CF0"
                  v-model.trim="customerInfo.city" label="City" variant="outlined" />
              </div>
              <div class="input-container mtInput">
                <v-text-field density="comfortable" class="details-input" color="#8E8C8CF0"
                  v-model.trim="customerInfo.state" label="State/Province/Region" variant="outlined" />
                <v-text-field density="comfortable" class="details-input" color="#8E8C8CF0"
                  v-model.trim="customerInfo.zipcode" label="Zip/Postal Code" variant="outlined" />
              </div>
            </v-card>
          </div>
          <div class="content-container">
            <div class="info-left">
              <h5>Notification</h5>
              <p class="client-para">
                Choose how you’d like to keep this client up to date about their appointments and sales, like vouchers
                and
                memberships.
              </p>
            </div>
            <v-card class="input-card">
              <div class="input-container">
                <div class="switch-main">
                  <h5>Client Notification</h5>
                  <div class="switch-container">
                    <v-switch v-model.number="customerInfo.email_notification" :true-value="1" :false-value="0"
                      hide-details inset color="#00be70" value="#00be70" class="custom-switch">
                      <template v-slot:label>
                        <p class="input__label">Send email notifications.</p>
                      </template>
                    </v-switch>
                  </div>
                  <div class="switch-container">
                    <v-switch v-model.number="customerInfo.text_notification" :true-value="1" :false-value="0"
                      hide-details inset color="#00be70" value="#00be70" class="custom-switch">
                      <template v-slot:label>
                        <p class="input__label">Send text notifications.</p>
                      </template>
                    </v-switch>
                  </div>
                  <div class="switch-container">
                    <v-switch v-model.number="customerInfo.push_notification" :true-value="1" :false-value="0"
                      hide-details inset color="#00be70" value="#00be70" class="custom-switch">
                      <template v-slot:label>
                        <p class="input__label">Send push notifications.</p>
                      </template>
                    </v-switch>
                  </div>
                </div>
                <div class="switch-main">
                  <h5>Marketing Notification</h5>
                  <div class="switch-container">
                    <v-switch v-model.number="customerInfo.marketing_email_notification" :true-value="1"
                      :false-value="0" hide-details inset color="#00be70" value="#00be70" class="custom-switch">
                      <template v-slot:label>
                        <p class="input__label">
                          Client accepts email marketing notifications.
                        </p>
                      </template>
                    </v-switch>
                  </div>
                  <div class="switch-container">
                    <v-switch v-model.number="customerInfo.marketing_text_notification" :true-value="1" :false-value="0"
                      hide-details inset color="#00be70" value="#00be70" class="custom-switch">
                      <template v-slot:label>
                        <p class="input__label">
                          Client accepts text message marketing notifications.
                        </p>
                      </template>
                    </v-switch>
                  </div>
                  <div class="switch-container">
                    <v-switch v-model.number="customerInfo.clint_push_notification" :true-value="1" :false-value="0"
                      hide-details inset color="#00be70" value="#00be70" class="custom-switch">
                      <template v-slot:label>
                        <p class="input__label">
                          Client accepts push marketing notifications.
                        </p>
                      </template>
                    </v-switch>
                  </div>
                </div>
              </div>
            </v-card>
          </div>
        </div>
      </div>

      <!-- Bottom save button -->
      <StickyBottom rightText="Save" />

      <!-- Toast notifications -->
      <ToastModal />
    </div>
  </v-form>
</template>

<script setup>
import Header from "@/components/reusable/header.vue";
import MobileHeader from "@/components/reusable/mobile-header.vue";
import StickyBottom from "@/components/reusable/sticky-bottom.vue";
import ToastModal from "@/components/toast-modal";
import { IDelete } from "~/assets/svg/svgs";
import { useToasterStore } from "@/store/toaster";
import { useClientStore } from "@/store/client";
import { useEditClientPrevious } from "~/store/editClientPreviousPage";
import Croppie from 'croppie';
import 'croppie/croppie.css';

definePageMeta({ layout: false });
useHead({ title: "Client/Edit Client" });

const { url } = useEditClientPrevious();
const { $router } = useNuxtApp();
const clientStore = useClientStore();
const route = useRoute();
const { getCustomerDataById, updateCustomer } = useCustomer();

const showCroppie = ref(false); // Controls visibility of image cropping interface
const croppieInstance = ref(null); // Holds the Croppie library instance for image cropping
const currentFileIndex = ref(null); // Tracks current file being edited in cropper
const previewImage = ref(""); // Stores the preview URL for uploaded/cropped image
const isSubmitting = ref(false); // Tracks form submission state
const toasterStore = useToasterStore(); // Toast notification handler
// Customer information form data
const customerInfo = ref({
  fname: "",
  lname: "",
  phone: "",
  email: "",
  isInvite: 0,
  address_line_1: "",
  address_line_2: "",
  country: 0,
  city: "",
  state: "",
  zipcode: "",
  dob: "",
  gender: 0,
  image: "",
  email_notification: 0,
  text_notification: 0,
  push_notification: 0,
  marketing_email_notification: 0,
  marketing_text_notification: 0,
  clint_push_notification: 0,
});

// Handles file upload for profile image
const onUploadFilesHandler = (event) => {
  const target = event.target;
  const files = target.files;
  // Guard clause to catch cases where `files` or `files[0]` is falsy (null included)
  if (!files || !files[0]) return;

  const file = files[0];

  // Validate file size (1MB limit)
  if (file.size > 1 * 1024 * 1024) {
    toasterStore.error({ text: `Large Image ${file.name}: Please upload images smaller than 1 MB.` });
    return;
  }

  const url = URL.createObjectURL(file);
  previewImage.value = url;
  customerInfo.value.image = file;
  currentFileIndex.value = previewImage.value.length - 1;
  showCroppieFunc(currentFileIndex.value);
};

// Initialize Croppie instance for image cropping
const initCroppie = (url) => {
  nextTick(() => {
    croppieInstance.value = new Croppie(document.getElementById('croppie'), {
      url: url,
      viewport: { width: 350, height: 350, type: 'circle' },
      boundary: { width: '100%', height: '100%' },
    });
  });
};

// Process and save cropped image
const cropImage = () => {
  croppieInstance.value.result({
    type: 'blob',
    format: 'png',
    quality: 1,
  }).then((croppedBlob) => {
    const url = URL.createObjectURL(croppedBlob);
    const file = new File([croppedBlob], `cropped_image_${currentFileIndex.value}.png`, { type: 'image/png' });

    previewImage.value = url;
    customerInfo.value.image = file
    showCroppie.value = false;
    croppieInstance.value.destroy();
    croppieInstance.value = null;
  });
};

// Cancel image cropping operation
const cancelCroppie = () => {
  if (currentFileIndex.value !== null) {
    previewImage.value = '';
    currentFileIndex.value = null;
  }
  showCroppie.value = false;
  if (croppieInstance.value) {
    croppieInstance.value.destroy();
    croppieInstance.value = null;
  }
};

// Show cropping interface for selected image
const showCroppieFunc = (index) => {
  currentFileIndex.value = index;
  showCroppie.value = true;
  initCroppie(previewImage.value);
};

// Remove profile image
const deleteImg = () => {
  customerInfo.value.image = null;
  previewImage.value = '';
}

// Handle form submission and customer update
const onSubmitHandler = async () => {
  isSubmitting.value = true;

  // Permission check
  if (!isPermissionGrantHandler("edit_customer")) {
    toasterStore.error({
      text: "You don't have permission to perform this action",
    });
    isSubmitting.value = false;
    return;
  }

  // Form validation
  if (!customerInfo.value.fname || !customerInfo.value.lname) {
    toasterStore.error({ text: "Please Correct All Form Errors" });
    isSubmitting.value = false;
    return;
  }

  // Email validation for app invitation
  if (customerInfo.value.isInvite == 1 && (!customerInfo.value.email || customerInfo.value.email == "")) {
    toasterStore.error({ text: "Email is required" });
    isSubmitting.value = false;
    return;
  }

  //Email Validation
  let validRegex =
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
  if (
    customerInfo.value.email != "" &&
    !customerInfo.value.email.match(validRegex)
  ) {
    toasterStore.error({ text: "Email Is Not Valid" });
    isSubmitting.value = false;
    return;
  }

  //Mobile Validation
  let mobileRegex = /^\d{10}$/;
  if (
    customerInfo.value.phone != "" &&
    !customerInfo.value.phone.match(mobileRegex)
  ) {
    toasterStore.error({ text: "Mobile Number Is Not Valid" });
    isSubmitting.value = false;
    return;
  }

  if (previewImage.value == customerInfo.value.image) {
    customerInfo.value.image = '';
  }

  customerInfo.value.dob = customerInfo.value.dob
    ? customerInfo.value.dob.replace(/-/g, "/")
    : "";
  const formData = new FormData();
  Object.keys(customerInfo.value).forEach((key) => {
    if (key != "image" || customerInfo.value[key] != "") {
      formData.append(key, customerInfo.value[key]);
    }
  });
  formData.append("customer_id", route.params.id);

  const { status } = await updateCustomer(formData);

  if (status) {
    UpdateClientBack();
    toasterStore.success({ text: "Client Updated Successfully" });
    isSubmitting.value = false;
    $router.back();
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
    isSubmitting.value = false;
  }
  isSubmitting.value = false;
};

// Loading state tracker
const isLoading = ref(false);

// Handle navigation back to client list
const UpdateClientBack = () => {
  clientStore.clientState = route?.params?.id;
  navigateTo("/client");
};

// Initialize component with customer data
onBeforeMount(async () => {
  if (!isPermissionGrantHandler("edit_customer")) {
    toasterStore.error({
      text: "You don't have permission to perform this action",
    });
  }
  isLoading.value = !isLoading.value;
  const { data } = await getCustomerDataById(route.params.id);
  customerInfo.value = {
    ...data,
    gender: +data.gender,
    country: +parseInt(data.country),
  };
  previewImage.value = customerInfo.value.image;
  isLoading.value = !isLoading.value;
});
</script>

<style scoped src="../add-client/add-client.css" />
<style scoped>
:deep(.v-selection-control--dirty .v-switch__track) {
  opacity: 1 !important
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

.client-para {
  color: #566a7f;
  width: 19.063rem;
}

:deep(.custom-switch .v-switch__thumb) {
  color: white !important;
}

.input-container {
  align-items: flex-start !important;
}

:deep(.custom-switch .v-input__control) {
  width: 100%;
  display: flex;
  grid-area: auto;
}

.flex-usage {
  display: flex;
  flex-direction: column;
  align-items: flex-start
}

.switch-main {
  width: 50% !important;
  display: flex;
  align-items: flex-start;
  flex-direction: column
}

:deep(.v-input--density-default) {
  display: flex;
  align-items: flex-start
}

@media (max-width: 950px) {
  .card-container {
    height: calc(100vh - 7rem) !important;
  }

  .switch-main {
    width: 100% !important;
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
</style>
