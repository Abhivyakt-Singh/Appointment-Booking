<template>
  <div class="main" style="padding-bottom: 0 !important">
    <v-form class="main" @submit.prevent="uploadImage">
      <Header fromPage="Setting" title="Marketing" subtitle="Push notification marketing" btnContained="Save"
        toPage="/setting/marketing/push-notification-marketing"
        centerPage="/setting/marketing/push-notification-marketing" btnContainedType="sumbit"
        :isSubmitting="isSubmitting" :crossIcon="true" :headerBtnContain="true" />
      <MobileHeader title="Push notification" fromPage="/setting/marketing/push-notification-marketing" blank=" " />
      <div class="card-container">
        <div class="card-main">
          <div class="content-container" style="position: relative;z-index: 10;">
            <div class="info-left none">
              <h5>Message Content</h5>
              <p>
                Add image, message title and message
              </p>
            </div>
            <v-card class="input-card">
              <div class="avatar-container" style="margin-top: 0 !important">
                <v-avatar class="profile-img " @click="$refs.fileInput.click()" v-if="!previewImage">
                  <input style="display: none" ref="fileInput" type="file" name="file-upload" accept="image/*"
                    @change="onUploadFilesHandler" />
                  <div class="image-uploader"></div>
                  <div class="upl-text">Add Image</div>
                </v-avatar>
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
                <v-avatar class="activeprofile-img" v-if="previewImage">
                  <img :src="previewImage" alt="" class="avatar-img" />
                  <div class="activedelete-btn" @click="previewImage = ''" v-html="IDelete" />
                </v-avatar>
              </div>
              <div class="input-container mtInput">
                <v-text-field density="comfortable" class="details-input" color="#002478" label="Message Title"
                  variant="outlined" placeholder="Write message title here"
                  v-model="notifications.title" />
              </div>
              <div class="input-container mtInput">
                <v-textarea density="comfortable" class="details-input" color="#002478" label="Message Body"
                  variant="outlined" placeholder="Write message here" v-model="notifications.body" />
              </div>
            </v-card>
          </div>
          <div class="content-container">
            <div class="info-left">
              <h5>Select Customers</h5>
              <p>Add customer names to send this push notification</p>
            </div>
            <v-card class="input-card" style="box-shadow: var(--shadow) !important;">
              <div class="text-center">
                <img src="~/assets/images/user-icon.png" width="70" alt="" />
                <p v-if="!selectedClients.length">Add customer names to send this push notification</p>
                <h2 v-if="selectedClients.length > 0" class="total-customer">Total {{ selectedClients.length }} Customer added</h2>
                <v-btn color="#002478" class="mt-4" @click="clientStore?.open">
                  <span class="white">{{ selectedClients.length > 0 ? `Edit Client` : `Assign Client` }}</span>
                </v-btn>
              </div>
            </v-card>
          </div>
          <div class="content-container pb-2">
            <div class="info-left">
              <h5>Delivery Timeline</h5>
              <p>
                select date and time to send this message
              </p>
            </div>
            <v-card class="input-card">
              <div class="inputs-">
                <v-radio-group inline>
                  <v-radio label="Send Now" :value="0" @click="dateSelection" />
                  <v-radio label="Send Later" :value="1" @click="toggleInput" />
                </v-radio-group>
                <div class="input__" v-if="showInput">
                  <v-text-field density="comfortable" class="details-input" type="datetime-local" color="#002478"
                    label="Select Date" variant="outlined" v-model="notifications.delivery_date" />
                </div>
              </div>
            </v-card>
          </div>
          <div class="Save">
            <v-btn class="btn-containined hide-desktop">Save</v-btn>
          </div>
          <template v-if="clientStore?.isOpen">
            <customerModal @getSelectedClientEmit="getSelectedClientEmit" :existedClients="selectedClients" />
          </template>
        </div>
      </div>
    </v-form>
  </div>
</template>

<script setup>
import moment from "moment";
import Header from "@/components/reusable/header.vue";
import MobileHeader from "@/components/reusable/mobile-header.vue";
import customerModal from "@/modals/customerModal";
import Croppie from 'croppie';
import 'croppie/croppie.css';
import { IDelete } from "~/assets/svg/svgs";
import { useToasterStore } from "@/store/toaster";
import { usePushClientStore } from "@/store/pushClients";

definePageMeta({ layout: false });
useHead({ title: "Setting/Marketing/Add Message" });

const clientStore = usePushClientStore();
const toasterStore = useToasterStore();
const { uploadmage } = useImageUpload();
const { createPushNotification } = usePushNotification();
const router = useRouter();

const showCroppie = ref(false);
const croppieInstance = ref(null);
const currentFileIndex = ref(null);
const showInput = ref(false);
const previewImage = ref("");
const image = ref(null);
const selectedClients = ref([]);
const notifications = ref({
  title: '',
  body: '',
  image: '',
  link: '',
  delivery_date: moment().format('YYYY-MM-DD hh:mm')
});

const dateSelection = () => {
  notifications.value.delivery_date = moment().format('YYYY-MM-DD hh:mm');
  showInput.value = false;
}

const uploadImage = async (folder_name = 'push_notification') => {
  if (previewImage.value != '') {
    const formData = new FormData();
    formData.append('folder_name', folder_name);
    formData.append('image', image.value);
    const { status, path } = await uploadmage(formData);
    if (status) {
      notifications.value.image = path;
      previewImage.value = '';
      onSubmitHandler();
    } else {
      toasterStore.error({ text: "Unable to save image" });
    }
  } else {
    onSubmitHandler();
  }
}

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
  image.value = file;
  currentFileIndex.value = previewImage.value.length - 1;
  showCroppieFunc(currentFileIndex.value);
};
const initCroppie = (url) => {
  nextTick(() => {
    croppieInstance.value = new Croppie(document.getElementById('croppie'), {
      url: url,
      viewport: { width: 308, height: 128, type: 'default' },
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
    image.value = file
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

const toggleInput = () => {
  showInput.value = !showInput.value;
};

const getSelectedClientEmit = (lists) => {
  selectedClients.value = lists;
}

const onSubmitHandler = async () => {
  if (notifications.value.title != '' && notifications.value.body != '' && selectedClients.value.length > 0) {
    let custIds = [];
    selectedClients.value.forEach(e => {
      custIds.push(e.id);
    });
    const { status } = await createPushNotification({
      title: notifications.value.title,
      body: notifications.value.body,
      image: notifications.value.image,
      delivery_date: notifications.value.delivery_date,
      link: notifications.value.link,
      customers: custIds
    });
    if (status) {
      toasterStore.success({ text: "Push Notification added Successfully" });
      router.back();
    } else {
      toasterStore.error({ text: "Something Went Wrong" });
    }
  }
}

</script>
<style scoped>
:deep(.v-textarea textarea::placeholder) {
  font-size: var(--font-size-medium);
  color: var(--black-text-color) !important;
}

.text {
  color: var(--text-color);
  font-size: var(--font-size-small);
}

:deep(.v-selection-control-group--inline) {
  flex-direction: column;
}

.inputs- {
  display: flex;
}

.text-center {
  padding: 10px 0;
}

.upload-text {
  font-size: 2rem;
  color: var(--text-color);
}

.input__ {
  width: 70%;
  padding-top: 4rem;
}

.upload-icon-container__ {
  display: flex;
  justify-content: center;
}

@media (max-width: 950px) {
  :deep(.v-textarea textarea::placeholder) {
    font-size: var(--font-size-small);
  }

  :deep(.v-btn__content) {
    text-transform: capitalize;
  }

  .Save {
    padding: 0 1rem !important;
    bottom: 0.5rem !important;
  }

  .card-container {
    height: calc(100vh - 8rem) !important;
  }
}
</style>
<style scoped src="../../../client/client.css" />
<style scoped src="../../../client/add-client/add-client.css" />
<style scoped src="../../../staff/staff.css" />
<style scoped src="../../marketing/marketing.css" />
<style scoped src="../../business-detail/business-detail.css" />
<style>
.profile-img {
  height: 128px !important;
  width: 308px !important;
  border-radius: 10px !important;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.activedelete-btn {
  right: -3rem !important;
}

.activeprofile-img {
  height: 128px !important;
  width: 308px !important;
  border-radius: 10px !important;
}

.activeprofile-img .avatar-img {
  height: 100%;
  width: 100%;
  border-radius: 10px !important;
}

.image-uploader {
  height: 45px;
  width: 45px;
  background: url('~/assets/images/client/image-uplo.png');
  background-size: contain;
  background-repeat: no-repeat;
}

.upl-text {
  font-weight: 500;
  font-size: 1.2rem;
  color: #AFADB6;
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