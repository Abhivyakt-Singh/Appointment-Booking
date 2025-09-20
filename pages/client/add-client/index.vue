<template>
  <!-- Main form container with submit handler -->
  <v-form class="main" @submit.prevent="onSubmitHandler">
    <!-- Desktop header component with Add Client title and submit button -->
    <Header fromPage="Client" title="Add Client" btnContained="Add" btnContainedType="sumbit" toPage="/client"
      :isSubmitting="isSubmitting" :crossIcon="true" :headerBtnContain="true" />

    <!-- Mobile header component -->
    <MobileHeader title="Add Client" fromPage="/client" blank=" " />

    <div class="card-container">
      <div class="card-main">
        <!-- Basic Client Details Section -->
        <div class="content-container" style="position: relative;z-index: 10;">
          <div class="info-left none">
            <h5>Client Basic Details</h5>
            <p class="client-para">
              The SMS number and email address will be used for client reminders
            </p>
          </div>
          <v-card class="input-card">
            <!-- Profile Image Upload Section -->
            <div class="avatar-container">
              <!-- Default avatar with upload trigger -->
              <v-avatar class="profile-img " @click="$refs.fileInput.click()" v-if="!previewImage">
                <!-- Hidden file input for image upload -->
                <input style="display: none" ref="fileInput" type="file" name="file-upload" accept="image/*"
                  @change="onUploadFilesHandler" />
                <img class="avatar-img" src="" />
                <div class="upload-text" />
                <div class="plus-container_">
                  <v-icon icon="mdi-plus" size="14" color="#fff" />
                </div>
              </v-avatar>

              <!-- Image Cropping Interface -->
              <div v-if="showCroppie" class="crop-box">
                <div class="action-cropper-buttons">
                  <div class="adjust-text">Adjust Photos</div>
                  <div class="button-box">
                    <!-- Cancel crop button -->
                    <div class="button" @click="cancelCroppie">
                      <v-icon icon="mdi-delete-outline" size="22" color="#ef0909" />
                    </div>
                    <!-- Confirm crop button -->
                    <div class="button" @click.stop="cropImage">Continue</div>
                  </div>
                </div>
                <!-- Croppie container -->
                <div class="crop-showcase">
                  <div id="croppie" />
                </div>
              </div>

              <!-- Preview of uploaded/cropped image -->
              <v-avatar class="activeprofile-img" v-if="previewImage">
                <img :src="previewImage" alt="" class="avatar-img" />
                <div class="activedelete-btn">
                  <!-- SVG -->
                </div>
              </v-avatar>
            </div>

            <!-- Basic Information Input Fields -->
            <div class="input-container">
              <!-- First Name Input - Required -->
              <v-text-field class="details-input" density="comfortable" color="#002478"
                v-model.trim="customerInfo.fname" :rules="[(v) => !!v || 'First Name is required']" label="First Name*"
                variant="outlined" />
              <!-- Last Name Input - Required -->
              <v-text-field density="comfortable" class="details-input" color="#002478"
                v-model.trim="customerInfo.lname" :rules="[(v) => !!v || 'Last Name is required']" label="Last Name*"
                variant="outlined" />
            </div>

            <!-- Contact Information Input Fields -->
            <div class="input-container mtInput">
              <!-- Phone Number Input -->
              <v-text-field inputmode="numeric" density="comfortable" class="details-input" color="#002478"
                v-model.trim="customerInfo.phone" label="Phone" variant="outlined" />
              <!-- Email Input - Required -->
              <v-text-field density="comfortable" class="details-input" color="#002478" label="Email *"
                variant="outlined" v-model.trim="customerInfo.email" />
            </div>

            <!-- Online Account Invitation Toggle -->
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
                We'll send them a link to download the Salonnz app so that they can start managing their calendar.
              </p>
            </div>
          </v-card>
        </div>

        <!-- Additional Information Section -->
        <div class="content-container">
          <div class="info-left">
            <h5>Additional Information</h5>
            <p class="client-para">
              Client’s personal information are confidential and won't be shared with anyone.
            </p>
          </div>
          <v-card class="input-card">
            <!-- Gender and Birth Date Inputs -->
            <div class="input-container mtInput">
              <v-select class="select-input" density="comfortable" label="Gender" color="#002478" :items="[
                { title: 'Male', value: 0 },
                { title: 'Female', value: 1 },
              ]" variant="outlined" v-model="customerInfo.gender" />
              <v-text-field density="comfortable" class="details-input" type="date" color="#002478"
                label="Select Birth Date" variant="outlined" v-model="customerInfo.dob" />
            </div>

            <!-- Address Information Inputs -->
            <div class="input-container mtInput">
              <!-- Country Selection -->
              <v-select class="select-input" density="comfortable" label="Country" :items="[
                { title: 'INDIA', value: 0, },
                { title: 'USA', value: 1 },
                { title: 'Canada', value: 2 },
                { title: 'UK', value: 3 },
                { title: 'Australia', value: 4 },
                { title: 'New Zealand', value: 5 },
                { title: 'Ireland', value: 6 },
              ]" variant="outlined" v-model="customerInfo.country" />
              <!-- Address Line 1 -->
              <v-text-field density="comfortable" class="details-input" color="#002478"
                v-model.trim="customerInfo.address_line_1" label="Address Line 1" variant="outlined" />
            </div>

            <!-- Additional Address Fields -->
            <div class="input-container mtInput">
              <v-text-field density="comfortable" class="details-input" color="#002478"
                v-model.trim="customerInfo.address_line_2" label="Address Line 2" variant="outlined" dense />
              <v-text-field density="comfortable" class="details-input" color="#002478" v-model.trim="customerInfo.city"
                label="City" variant="outlined" />
            </div>

            <!-- State and Zip Code Fields -->
            <div class="input-container mtInput">
              <v-text-field density="comfortable" class="details-input" color="#002478" model-value=""
                label="State/Province/Region" variant="outlined" />
              <v-text-field inputmode="numeric" density="comfortable" class="details-input" color="#002478"
                v-model="customerInfo.zipcode" label="Zip/Postal Code" variant="outlined" />
            </div>
          </v-card>
        </div>

        <!-- Notification Preferences Section -->
        <div class="content-container pb-5">
          <div class="info-left">
            <h5>Notification</h5>
            <p class="client-para">
              Choose how you’d like to keep this client up to date about their appointments and sales, like vouchers and
              memberships.
            </p>
          </div>
          <v-card class="input-card">
            <div class="input-container">
              <!-- Client Notification Preferences -->
              <div class="switch-main">
                <h5>Client Notification</h5>
                <!-- Email Notifications Toggle -->
                <div class="switch-container">
                  <v-switch v-model.number="customerInfo.email_notification" :true-value="1" :false-value="0"
                    hide-details inset color="#00be70" class="custom-switch">
                    <template v-slot:label>
                      <p class="input__label">Send email notifications.</p>
                    </template>
                  </v-switch>
                </div>

                <!-- Text Notifications Toggle -->
                <div class="switch-container">
                  <v-switch v-model.number="customerInfo.text_notification" :true-value="1" :false-value="0"
                    hide-details inset color="#00be70" class="custom-switch" value="#071C4D">
                    <template v-slot:label>
                      <p class="input__label">Send text notifications.</p>
                    </template>
                  </v-switch>
                </div>

                <!-- Push Notifications Toggle -->
                <div class="switch-container">
                  <v-switch v-model.number="customerInfo.push_notification" :true-value="1" :false-value="0"
                    hide-details inset color="#00be70" class="custom-switch" value="#071C4D">
                    <template v-slot:label>
                      <p class="input__label">Send push notifications.</p>
                    </template>
                  </v-switch>
                </div>
              </div>

              <!-- Marketing Notification Preferences -->
              <div class="switch-main">
                <h5>Marketing Notification</h5>
                <!-- Marketing Email Toggle -->
                <div class="switch-container">
                  <v-switch v-model.number="customerInfo.marketing_email_notification" :true-value="1" :false-value="0"
                    hide-details inset color="#00be70" class="custom-switch" value="#071C4D">
                    <template v-slot:label>
                      <p class="input__label">
                        Client accepts email marketing notifications.
                      </p>
                    </template>
                  </v-switch>
                </div>
                <!-- Marketing Text Toggle -->
                <div class="switch-container">
                  <v-switch v-model.number="customerInfo.marketing_text_notification" :true-value="1" :false-value="0"
                    hide-details inset color="#00be70" class="custom-switch" value="#071C4D">
                    <template v-slot:label>
                      <p class="input__label">
                        Client accepts text message marketing notifications.
                      </p>
                    </template>
                  </v-switch>
                </div>

                <!-- Marketing Push Notifications Toggle -->
                <div class="switch-container">
                  <v-switch v-model.number="customerInfo.clint_push_notification" :true-value="1" :false-value="0"
                    hide-details inset value="#071C4D" color="#00be70" class="custom-switch">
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

    <!-- Sticky Bottom Navigation -->
    <StickyBottom leftText="" rightText="Add" :isSubmitting="isSubmitting" />
  </v-form>
</template>

<script setup>
import Header from "@/components/reusable/header.vue";
import MobileHeader from "@/components/reusable/mobile-header.vue";
import StickyBottom from "@/components/reusable/sticky-bottom.vue";
import { useToasterStore } from "@/store/toaster";
import { useLocationStore } from "@/store/location";
import Croppie from 'croppie';
import 'croppie/croppie.css';

// Set page title
useHead({ title: "Client/Add Client" });

const locationStore = useLocationStore();
const toasterStore = useToasterStore();
const { $router } = useNuxtApp();
const { createCustomer } = useCustomer();

// Image cropping related refs
const showCroppie = ref(false); // Controls visibility of image cropping interface
const croppieInstance = ref(null); // Holds the Croppie library instance
const currentFileIndex = ref(null); // Tracks current file being edited
const previewImage = ref(""); // Stores preview URL of uploaded/cropped image
const isSubmitting = ref(false); // Tracks form submission state

// Main customer information object
const customerInfo = ref({
  fname: "", // First name
  lname: "", // Last name
  phone: "", // Phone number
  email: "", // Email address
  isInvite: 0, // Flag for sending app invitation
  address_line_1: "", // Primary address
  address_line_2: "", // Secondary address
  country: 0, // Country selection
  city: "", // City
  state: "", // State
  zipcode: "", // Postal code
  dob: "", // Date of birth
  gender: 0, // Gender selection
  image: "", // Profile image
  email_notification: 1, // Email notifications toggle
  text_notification: 1, // SMS notifications toggle
  push_notification: 1, // Push notifications toggle
  marketing_email_notification: 1, // Marketing email toggle
  marketing_text_notification: 1, // Marketing SMS toggle
  clint_push_notification: 1, // Marketing push notifications toggle
});

// Function to update country from location
const updateCountryFromLocation = () => {
  if (locationStore.locations.length > 0) {
    // Find location with ID 1 from all locations in the store
    const location = locationStore.locations.find(loc => loc.id === 1);
    if (location) {
      customerInfo.value.country = parseInt(location.country) ?? 0;
    }
  }
};

// Watch for changes in the locations array
watch(() => locationStore.locations, () => {
  updateCountryFromLocation();
}, { immediate: true });

// Handles file upload for profile image
const onUploadFilesHandler = (event) => {
  const target = event.target;
  const files = target.files;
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

// Initializes Croppie image cropper
const initCroppie = (url) => {
  nextTick(() => {
    croppieInstance.value = new Croppie(document.getElementById('croppie'), {
      url: url,
      viewport: { width: 350, height: 350, type: 'circle' },
      boundary: { width: '100%', height: '100%' },
    });
  });
};

// Processes the cropped image
const cropImage = () => {
  croppieInstance.value.result({
    type: 'blob',
    format: 'png',
    quality: 1,
  }).then((croppedBlob) => {
    const url = URL.createObjectURL(croppedBlob);
    const file = new File([croppedBlob], `cropped_image_${currentFileIndex.value}.png`, { type: 'image/png' });

    previewImage.value = url;
    customerInfo.value.image = file;
    showCroppie.value = false;
    croppieInstance.value.destroy();
    croppieInstance.value = null;
  });
};

// Cancels image cropping process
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

// Shows the cropping interface
const showCroppieFunc = (index) => {
  currentFileIndex.value = index;
  showCroppie.value = true;
  initCroppie(previewImage.value);
};

// Handles form submission
const onSubmitHandler = async () => {
  isSubmitting.value = true;
  
  // Check user permissions
  if (!isPermissionGrantHandler("add_customer")) {
    toasterStore.error({
      text: "You don't have permission to perform this action",
    });
    isSubmitting.value = false;
    return;
  }

  // Validate required fields
  if (!customerInfo.value.fname || !customerInfo.value.lname) {
    toasterStore.error({ text: "Please Correct All Form Errors" });
    isSubmitting.value = false;
    return;
  }

  // Validate email if invitation is enabled
  if (customerInfo.value.isInvite == 1 && (!customerInfo.value.email || customerInfo.value.email == "")) {
    toasterStore.error({ text: "Email is required" });
    isSubmitting.value = false;
    return;
  }

  // Validate email format
  let validRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
  if (customerInfo.value.email != "" && !customerInfo.value.email.match(validRegex)) {
    toasterStore.error({ text: "Email Is Not Valid" });
    isSubmitting.value = false;
    return;
  }

  // Validate phone number format
  let mobileRegex = /^\d{10}$/;
  if (customerInfo.value.phone != "" && !customerInfo.value.phone.match(mobileRegex)) {
    toasterStore.error({ text: "Mobile Number Is Not Valid" });
    isSubmitting.value = false;
    return;
  }

  // Format date of birth
  customerInfo.value.dob = customerInfo.value.dob.replace(/-/g, "/");
  
  // Prepare form data for submission
  const formData = new FormData();
  Object.keys(customerInfo.value).forEach((key) => {
    formData.append(key, customerInfo.value[key]);
  });

  // Submit customer data
  const { status } = await createCustomer(formData);
  if (status) {
    toasterStore.success({ text: "Client Created Successfully" });
    isSubmitting.value = false;
    $router.back();
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
    isSubmitting.value = false;
  }
  isSubmitting.value = false;
};

// Initialize component - ensure locations are loaded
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
<style scoped src="./add-client.css" />