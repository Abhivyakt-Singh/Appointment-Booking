<template>
  <div class="main">
    <MobileHeader title="Customer Review" fromPage="/setting" blank=" " />
    <Header fromPage="Setting" title="Review" toPage="/setting" centerPage="/setting/review" subtitle="Review Settings"
      :isSubmitting="isSubmitting" :crossIcon="false" :headerBtnContain="false" :notificationUser="true" />
    <div class="card-container" v-if="reviewSettings">
      <div class="card-main">
        <div class="appointment review-card">
          <v-card>
            <v-tabs>
              <h3 class="card-title-text">Review Settings</h3>
            </v-tabs>
            <v-window v-model="tab" style="height: 100%">
              <div class="table-container">
                <div class="table-inner">
                  <div class="settings__card">
                    <ul class="reviewList">
                      <li class="one">
                        Turn Review :
                        <v-switch v-model.number="reviewSettings.turn_review" @update:modelValue="changeSettings"
                          :true-value="1" :false-value="0" inset color="#47c43c" class="custom-switch"></v-switch>
                      </li>
                      <li class="two">
                        Staff Review :
                        <div>
                          <v-switch v-model.number="reviewSettings.staff_review" @update:modelValue="changeSettings"
                            :true-value="1" :false-value="0" inset color="#47c43c" class="custom-switch"></v-switch>
                        </div>
                        <div style="width: 8rem" v-if="reviewSettings.staff_review === 1">
                          <v-select class="select-input" density="comfortable" label=" "
                            v-model="reviewSettings.staff_review_count" @update:modelValue="changeSettings" :items="[
                              { title: '1', value: 1 },
                              { title: '2', value: 2 },
                              { title: '3', value: 3 },
                              { title: '4', value: 4 },
                              { title: '5', value: 5 },
                            ]" variant="simple" />
                        </div>
                      </li>
                      <li class="three">
                        Minimum star rating to request social review :
                        <div style="width: 8rem">
                          <v-select class="select-input" density="comfortable" label=" " :items="[
                            { title: '1', value: 1 },
                            { title: '2', value: 2 },
                            { title: '3', value: 3 },
                            { title: '4', value: 4 },
                            { title: '5', value: 5 },
                          ]" v-model="reviewSettings.min_social_review" @update:modelValue="changeSettings"
                            variant="simple" />
                        </div>
                      </li>
                      <li class="four">
                        Send review after checkout :
                        <div>
                          <h4 class="settings__text">Automatic</h4>
                        </div>
                        <div>
                          <v-select class="select-input width-10r" density="comfortable" label=" " :items="[
                            { title: 'Instantly', value: 0 },
                            { title: '5 Min', value: 5 },
                            { title: '10 Min', value: 10 },
                            { title: '20 Min', value: 20 },
                            { title: '30 Min', value: 30 },
                            { title: '45 Min', value: 45 },
                            { title: '60 Min', value: 60 },
                            { title: '120 Min', value: 120 },
                          ]" v-model="reviewSettings.review_option" @update:modelValue="changeSettings"
                            variant="simple" />
                        </div>
                      </li>
                    </ul>
                  </div>
                  <div class="settings__card mT">
                    <ToggleSwitchMsg :review_questions="reviewSettings.review_questions" :questions="questions"
                      @update:review-question="updateReview" @added="updated" />
                  </div>
                  <div class="settings__card mT">
                    <div>
                      <h4 class="qstn__text">Social Platform :</h4>
                      <p class="reviewQstn_text" style="margin-top: 0.5rem">
                        You can add more social platforms of your own to gather specific feedback. However, please note
                        that the default social platforms are predefined and cannot be edited or deleted.
                      </p>
                      <div>
                        <p class="defaultQstn-text">
                          Default Social Media :<span>( Select toggle switch to show or hide social platforms )</span>
                        </p>
                        <div>
                          <div class="item" v-for="social in socialList" :key="social.id"
                            :class="social.id === editSocial.id && showEditBox && 'edit-box-opn'">
                            <div class="show-edit-drop" v-if="social.id === editSocial.id && showEditBox" style="">
                              <p class="more_text">
                                Edit {{ editSocial.name }} :
                              </p>
                              <div class="review-box">
                                <div class="input-boxTwo">
                                  <div class="itemTwo-main">
                                    <div class="itemTwo">
                                      <div class="img__circle"
                                        :style="editSocial?.logo && { border: 'none !important' }">
                                        <label>
                                          <div>
                                            <img :class="editSocial?.logo ? 'edit-logo' : 'img_frame'"
                                              :src="editSocial?.logo ? `${editSocial.logo}` : `../../../../assets/images/review/imgFrame.png`" />
                                          </div>
                                          <input style="display: none" ref="fileInput" type="file" name="file-upload"
                                            accept="image/*"
                                            :disabled="editSocial.id == 1 || editSocial.id == 2 || editSocial.id == 3"
                                            @change="onUploadFilesHandler" />
                                        </label>
                                      </div>
                                      <div class="input-containerTwo">
                                        <v-text-field class="details-input" density="comfortable" color="#002478"
                                          label="" placeholder="Add Platform Name" variant="outlined"
                                          v-model="editSocial.name"
                                          :disabled="editSocial.id == 1 || editSocial.id == 2 || editSocial.id == 3" />
                                        <v-text-field style="margin-top: 0.5rem" class="details-input"
                                          density="comfortable" color="#002478" label="" placeholder="Add review link"
                                          variant="outlined" v-model="editSocial.review_link" />
                                      </div>
                                    </div>
                                    <div class="button__" @click="uploadImage(1)">
                                      <p>Update</p>
                                    </div>
                                    <div class="button__" @click="showEditBox = false">
                                      <p>Close</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div class="left">
                              <div>
                                <v-switch v-model.number="social.is_active"
                                  @update:modelValue="updateSocialStatus(social)" :true-value="1" :false-value="0" inset
                                  color="#47c43c" class="custom-switch switch" />
                              </div>
                              <div class="fbBox">
                                <div class="img-box">
                                  <img :src="social.logo" />
                                </div>
                                <div class="facebook">
                                  <p class="facebook_text">{{ social.name }}</p>
                                  <div class="card-content">
                                    <span class="link_text">
                                      {{ social.review_link }}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div class="right">
                              <div class="bothBtns-">
                                <div class="pencil" @click="enableEdit(social)" v-html="IPencil" />
                                <div class="delete-btn-" v-if="![1, 2, 3].includes(social.id)"
                                  @click=deletedSocial(social.id) v-html="IDelete" />
                              </div>
                            </div>
                          </div>
                        </div>

                        <p class="more_text">
                          Add More Social Platform :<span>( Select toggle switch to show or hide social platforms
                            )</span>
                        </p>
                        <div class="review-box">
                          <div v-if="showInputBoxTwo" class="input-boxTwo">
                            <div class="itemTwo-main">
                              <div class="itemTwo">
                                <div class="img__circle">
                                  <label>
                                    <div>
                                      <img class="img_frame" src="../../../../assets/images/review/imgFrame.png"
                                        v-if="previewImage == ''" />
                                      <img class="img_frame" :src="previewImage" v-if="previewImage != ''" />
                                    </div>
                                    <input style="display: none" ref="fileInput" type="file" name="file-upload"
                                      accept="image/*" @change="onUploadFilesHandler" />
                                  </label>
                                </div>
                                <div class="input-containerTwo">
                                  <v-text-field class="details-input" density="comfortable" color="#002478" label=""
                                    placeholder="Add Platform Name" variant="outlined" v-model="newSocial.name" />
                                  <v-text-field style="margin-top: 0.5rem" class="details-input" density="comfortable"
                                    color="#002478" label="" placeholder="Add review link" variant="outlined"
                                    v-model="newSocial.review_link" />
                                </div>
                              </div>
                              <div class="button__" @click="uploadImage(0)">
                                <p>Save</p>
                              </div>
                              <div class="button__" @click="showInputBoxTwo = false">
                                <p>Close</p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div class="custom-btn social-custom-btn" @click="toggleInputBoxTwo">
                          <div class="icon-circle">
                            <v-icon icon="mdi-plus" color="#002478" class="custom-icon" />
                          </div>
                          <p class="custom-btnText">
                            Add More Social Platforms
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </v-window>
          </v-card>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import ToggleSwitchMsg from "../../../../components/review/toggleSwitchMsg.vue";
import MobileHeader from "../../../../components/reusable/mobile-header.vue";
import Header from "@/components/reusable/header.vue";
import { useToasterStore } from "@/store/toaster";
import { IPencil, IDelete } from "~/assets/svg/svgs";

useHead({ title: "Setting/Review Settings" });

const { getFeedBackSettings, updateFeedbackSettings, createSocial, updateSocial, deleteSocial } = useFeedBackSettings();
const { uploadmage } = useImageUpload();
const toasterStore = useToasterStore();

const reviewSettings = ref(null);
const socialList = ref([]);
const questions = ref()
const previewImage = ref("");
const image = ref(null);
const showInputBoxTwo = ref(false);
const showEditBox = ref(false);
const newSocial = ref({
  logo: '',
  name: '',
  is_active: 0,
  review_link: ''
});
const editSocial = ref({
  id: '',
  newImage: 0,
  logo: '',
  name: '',
  is_active: 0,
  review_link: ''
});

watch(reviewSettings, (newVal, oldVal) => {
}, { deep: true });

const toggleInputBoxTwo = () => {
  showInputBoxTwo.value = true;
};

const onUploadFilesHandler = (event) => {
  const target = event.target;
  const files = target.files;
  if (!files || !files[0]) return;
  image.value = files[0];
  previewImage.value = URL.createObjectURL(files[0]);
};

const uploadImage = async (type, folder_name = 'social') => {
  if (previewImage.value != '') {
    const formData = new FormData();
    formData.append('folder_name', folder_name);
    formData.append('image', image.value);
    const { status, path } = await uploadmage(formData);
    if (status) {
      previewImage.value = '';
      if (type == 0) {
        newSocial.value.logo = path;
        addSocial();
      } else {
        editSocial.value.logo = path;
        updatedSocial();
      }
    } else {
      toasterStore.error({ text: "Unable to save image" });
    }
  } else {
    if (type == 0) {
      addSocial();
    } else {
      updatedSocial();
    }
  }
}

const addSocial = async () => {
  if (newSocial.value.name != '' && newSocial.value.review_link != '') {
    const { status } = await createSocial(newSocial.value);
    if (status) {
      newSocial.value = {
        logo: '',
        name: '',
        is_active: 0,
        review_link: ''
      };
      const data = await getFeedBackSettings();
      socialList.value = data.socials;
      showInputBoxTwo.value = false;
      toasterStore.success({ text: "Social Link Added Successfully" });
    } else {
      toasterStore.error({ text: "Something Went Wrong" });
    }
  }
};

const updateSocialStatus = async (social) => {
  const { status } = await updateSocial({
    social_id: social.id,
    name: social.name,
    is_active: social.is_active,
    review_link: social.review_link,
    logo: social.logo
  });
  if (status) {
    toasterStore.success({ text: "Settings Successfully" });
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
  }
}

const enableEdit = (social) => {
  showEditBox.value = true;
  editSocial.value = {
    id: social.id,
    logo: social.logo,
    newImage: 0,
    name: social.name,
    is_active: social.is_active,
    review_link: social.review_link
  };
  previewImage.value = '';
  image.value = '';
}

const updatedSocial = async () => {
  const { status } = await updateSocial({
    social_id: editSocial.value.id,
    name: editSocial.value.name,
    is_active: editSocial.value.is_active,
    logo: editSocial.value.logo,
    review_link: editSocial.value.review_link
  });
  if (status) {
    showEditBox.value = false;
    editSocial.value = {
      id: '',
      newImage: 0,
      logo: '',
      name: '',
      is_active: 0,
      review_link: ''
    }
    const data = await getFeedBackSettings();
    socialList.value = data.socials;
    toasterStore.success({ text: "Social Link Updated Successfully" });
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
  }
}

const deletedSocial = async (id) => {
  previewImage.value = ''
  const { status } = await deleteSocial({
    social_id: id
  });
  if (status) {
    const data = await getFeedBackSettings();
    socialList.value = data.socials;
    toasterStore.success({ text: "Social Deleted Successfully" });
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
  }
}

const updateReview = (question) => {
  reviewSettings.value.review_questions = question;
  changeSettings();
}

const changeSettings = async () => {
  const { status } = await updateFeedbackSettings(reviewSettings.value);
  if (status) {
    toasterStore.success({ text: "Settings Successfully" });
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
  }
}

const updated = async () => {
  const data = await getFeedBackSettings();
  questions.value = data.questions;
}

onBeforeMount(async () => {
  const data = await getFeedBackSettings();
  reviewSettings.value = data.settings;
  socialList.value = data.socials;
  questions.value = data.questions;
});
</script>

<style scoped>
.review-card {
  height: 88vh;
}

.item {
  position: relative;
}

:deep(.custom-switch .v-switch__thumb) {
  color: white !important;
}

.show-edit-drop {
  position: absolute;
  bottom: -15rem;
  left: 0;
  height: 15.5rem;
  width: 100%;
}

.input-containerTwo .v-input--disabled {
  border-radius: .5rem;
  color: black;
  font-weight: 800 !important;
  border: .5px solid #ABABAB !important;
}

.edit-logo {
  height: 5rem;
  width: 5rem;
  border-radius: 50%;
  border: none;
  object-fit: contain;
}

.hideDesktop {
  display: none !important;
}

.itemTwo-main {
  display: flex;
  align-items: center;
  column-gap: 3rem;
  width: 100%;
}

.svg_box {
  display: flex;
  align-items: center;
  margin-top: 1rem;
  column-gap: 1rem;
}

.card-main {
  max-width: 100rem !important;
}

.bothBtns- {
  display: flex;
  justify-content: flex-end;
  padding-top: 1rem;
  column-gap: 1rem;
}

.items- {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 1rem;
}

.itemsMain_ {
  border-radius: 1rem;
  border: 1px solid #e2e2ea;
  padding: 0 1.06rem;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
}

.img-box {
  width: 4.5rem;
  height: 4.5rem;
}

.fbBox {
  display: grid;
  grid-template-columns: 1fr 7fr;
  column-gap: 1rem;
}

.left {
  display: flex;
  align-items: center;
  column-gap: 1rem;
}

.card-content {
  align-items: center;
  margin-top: 1rem;
  column-gap: 0.5rem;
  width: auto;
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
}

.edit-box-opn {
  margin-bottom: 19rem;
}

@media (max-width: 950px) {
  .table-inner {
    padding: 0 !important;
  }

  .review-card {
    width: 100% !important;
  }

  .hideMobile {
    display: none !important;
  }

  .showMobile {
    display: block !important;
  }

  .img-box img {
    width: 100%;
    margin-top: 0.2rem;
  }

  .mItem {
    justify-content: space-between;
    align-items: center;
    border-radius: 1rem;
    border: 1px solid #e2e2ea;
    padding: 1rem 0.5rem;
    margin-top: 1rem;
  }

  .mItem .left {
    display: flex;
    gap: 1rem;
  }

  .pen-svg {
    width: 2.5rem !important;
    height: 2.5rem !important;
  }

  .item {
    padding: 0.5rem !important;
  }

  .link_text {
    font-size: 1rem !important;
    width: 100% !important;
  }

  .itemTwo-main {
    display: block !important;
    column-gap: 0 !important;
  }

  .img__circle {
    width: 4rem !important;
    height: 4rem !important;
  }

  .card-title-text {
    display: none;
  }

  .svg_box {
    column-gap: 0 !important;
  }

  .width-10r {
    width: 10rem;
  }

  .switch {
    margin-top: -2.5rem;
  }

  .facebook {
    margin-top: 0.3rem;
  }

  .pencil-alignment {
    cursor: pointer;
    margin-top: 1.6rem;
    margin-left: 0.2rem;
  }

  .edit-box-opn {
    margin-bottom: 24rem;
  }
}
</style>
<style scoped src="../../../client/client.css" />
<style scoped src="../../../new-appointment.css" />
<style scoped src="../../../appointment/appointment.css" />
<style scoped src="../review.css" />
<style scoped src="../../../staff/staff.css" />