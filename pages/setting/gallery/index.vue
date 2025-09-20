<template>
  <div class="main">
    <MobileHeader title="Gallery" toPage="/setting" blank_end=" " />
    <Header fromPage="Setting" title="Gallery" toPage="/setting" :crossIcon="false" :headerBtnContain="false"
      :notificationUser="true" />
    <div class="card-container">
      <div style="flex: 1;" class="position-relative">
        <div class="promocode position-relative card-bg-color">
          <div :class="isLoading && 'loading-none'" class="No-Discount" v-if="images?.length === 0">
            <EmptyPage v-if="!loading"
              image="https://salonnz-test-bucket.s3.amazonaws.com/images/AdminImg/discount-shape.png"
              text="No Image Upload Yet!" subText="" />
          </div>
          <HairStyle :images="images" :selectImage="selectImage" />
        </div>
        <v-btn v-if="isPermissionGrantHandler('add_gallery')" class="fab-icon fab-icon-round gallery-icon"
          color="#002478" icon="mdi-plus" @click="handleCurrentView('uploadImg')"></v-btn>
        <EditImgModal :currentView="currentView" :item="selectedItem" @current-view-update="currentViewHandle" />
      </div>
      <UploadImgModal :currentView="currentView" @current-view-update="currentViewHandle" />
    </div>
  </div>
</template>

<script setup>
import Header from "@/components/reusable/header.vue";
import MobileHeader from "@/components/reusable/mobile-header.vue";
import HairStyle from "../../../components/gallery/HairStyle.vue";
import UploadImgModal from "../../../components/gallery/UploadImgModal.vue";
import EditImgModal from "~/components/gallery/EditImgModal.vue";
import EmptyPage from "~/components/reusable/emptyPage.vue";
import { useToasterStore } from "@/store/toaster";

useHead({ title: "Settings/Gallery" });
const emit = defineEmits(["current-view-update"]);

const toasterStore = useToasterStore();
const { getGallery } = useGallery();

const images = ref([]);
const loading = ref(false);
const currentView = ref('');
const selectedItem = ref(null);

const handleCurrentView = (params) => {
  currentView.value = params;
}

const currentViewHandle = async (params) => {
  currentView.value = '';
  let { data } = await getGallery();
  images.value = data;
}

const selectImage = (item) => {
  if (isPermissionGrantHandler('edit_gallery')) {
    selectedItem.value = item;
    currentView.value = 'editImg';
  } else {
    toasterStore.error({ text: "Not enough permission" });
  }
}

onBeforeMount(async () => {
  loading.value = true
  let { data } = await getGallery();
  images.value = data;
  loading.value = false
});
</script>

<style scoped>
.card-container {
  max-width: 100rem;
}

.card-bg-color {
  background-color: var(--card-background-color);
}

.fab-icon {
  height: 5rem !important;
}

.No-Discount {
  height: 80vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

.fab-icon {
  position: absolute !important;
  bottom: 4rem !important;
  right: 2rem !important;
}

.promocode {
  overflow-y: scroll !important;
  padding-bottom: 3rem;
}

@media (max-width: 950px) {
  .fab-icon {
    bottom: 2rem !important;
    right: 2rem !important;
    height: 4rem !important;
  }

  .main {
    background-color: var(--card-background-color) !important;
  }
}
</style>
<style scoped src="../../client/client.css" />
<style scoped src="../../new-appointment.css" />
<style scoped src="../../appointment/appointment.css" />
<style scoped src="../gallery/gallery.css" />
<style scoped src="../promo-code/promo-code.css" />