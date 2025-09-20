<template>
  <div class="main">
    <NewHeader fromPage="My Account" :rightArrow="false" />
    <MobileHeader title="My Account" fromPage="/setting" blank=" " />
    <div class="card-container">
      <div class="card-main">
        <div class="my-account">
          <h2 class="blue-font none name_text">
            <v-icon class="mr-2">mdi-account</v-icon> My Account
          </h2>
          <div class="admin-name common d-flex align-center">
            <div class="letter position-relative mr-4">
              <span v-if="authStore?.user?.staff?.image && authStore?.user?.staff?.image != ''"><img
                  :src="authStore.user.staff.image" alt="" /></span>
              <span v-if="!authStore?.user?.staff?.image || authStore?.user?.staff?.image == ''">{{
                authStore.user.name[0] }}</span>
            </div>
            <div class="name">
              <h2 class="name_text capitalize-first">{{ authStore.user.name }}</h2>
              <p class="admin">{{ authStore.user.role.name }}</p>
            </div>
          </div>
          <div class="common">
            <h2 class="text__">Personal Information</h2>
            <div class="d-flex detail flex-wrap">
              <div class="d-flex align-center info">
                <strong>Email :</strong>
                <span>{{ authStore.user.staff.email }}</span>
              </div>
              <div class="d-flex align-center info">
                <strong>Phone :</strong>
                <span>{{ authStore.user.staff.phone }}</span>
              </div>
              <div class="d-flex align-center info">
                <strong>Role :</strong>
                <span>{{ authStore.user.role.name }}</span>
              </div>
              <div class="d-flex align-center info">
                <strong>Joining Date :</strong>
                <span>{{ authStore.user.staff.doj }}</span>
              </div>
              <div class="d-flex align-center info">
                <strong>Country :</strong>
                <span>{{ countryTitle }}</span>
              </div>
            </div>
          </div>
          <div class="common d-flex align-center justify-space-between">
            <div>
              <h2 class="text__ mb-4">Password</h2>
              <p class="info">*************</p>
            </div>
            <div class="change blue-font" @click="show = !show">
              <v-icon>mdi-pencil</v-icon> CHANGE
            </div>
          </div>
        </div>
      </div>
    </div>
    <!------------------------Filter Sidebar---------------------------------------->
    <div class="side-bar-container filter-sidebar" v-if="show">
      <v-card>
        <div class="sidebar-header">
          <v-icon icon="mdi-close" size="24" color="#566A7F" @click="show = false"></v-icon>
          <p class="card-title-text">Change Password</p>
          <p />
        </div>
        <div class="sidebar-card-content">
          <div class="sidebar-card-main mt-8">
            <v-text-field v-model="currentPassword" :append-icon="show3 ? 'mdi-eye' : 'mdi-eye-off'"
              :rules="[rules.required]" :type="show3 ? 'text' : 'password'" density="comfortable"
              class="details-input mt-10" color="#002478" label="Current Password" variant="outlined"
              @click:append="show3 = !show3">
            </v-text-field>
            <p class="mT-1">
              If you don't know your current password, you can log out and use
              the Forgot Password link on the Log In page.
            </p>
            <v-text-field v-model="newPassword" :append-icon="show1 ? 'mdi-eye' : 'mdi-eye-off'"
              :rules="[rules.required, rules.min]" :type="show1 ? 'text' : 'password'" density="comfortable"
              class="details-input mt-10" color="#002478" label="New Password" variant="outlined"
              @click:append="show1 = !show1">
            </v-text-field>
            <v-text-field v-model="confirmPassword" :append-icon="show2 ? 'mdi-eye' : 'mdi-eye-off'"
              :rules="[rules.required, rules.min]" :type="show2 ? 'text' : 'password'" density="comfortable"
              class="details-input mt-8" color="#002478" label="Confirm New Password" variant="outlined"
              @click:append="show2 = !show2">
            </v-text-field>
          </div>
        </div>
      </v-card>
      <div class="select-service-btn-container">
        <v-btn color="#002478" class="select-service-btn" @click="changePassword()">
          <p>Save Changes</p>
        </v-btn>
      </div>
    </div>
  </div>
</template>

<script>
import MobileHeader from "@/components/reusable/mobile-header.vue";
import { useAuthStore } from "~/store/auth";
import NewHeader from "@/components/setting/newHeader.vue";

export default {
  data() {
    return {
      show: false,
      show1: false,
      show2: false,
      show3: false,
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
      authStore: useAuthStore(),
      rules: {
        required: (value) => !!value || "Required.",
        min: (v) => v.length >= 8 || "Min 8 characters",
      },
      countries: [
        { title: 'India', value: 0 },
        { title: 'USA', value: 1 },
        { title: 'Canada', value: 2 },
        { title: 'UK', value: 3 },
        { title: 'Australia', value: 4 },
        { title: 'New Zealand', value: 5 },
        { title: 'Ireland', value: 6 },
      ],
    };
  },
  components: {
    MobileHeader,
    NewHeader
  },
  computed: {
    countryTitle() {
      const country = this.countries.find(country => country.value == this.authStore.user.staff.country);
      return country ? country.title : 'Unknown';
    },
  },
  methods: {
    changePassword() {
      const { $toast } = useNuxtApp();
      if (
        this.currentPassword == "" ||
        this.newPassword == "" ||
        this.confirmPassword == ""
      ) {
        $toast.error("Please fill all fields");
        return;
      }
      if (this.newPassword != this.confirmPassword) {
        $toast.error("Password Mismatch");
        return;
      }
      const authStore = useAuthStore();
      authStore
        .changePassword({
          id: authStore.user.id,
          current: this.currentPassword,
          new: this.newPassword,
        })
        .then((response) => {
          if (response.status) {
            $toast.success(response.message);
            this.show = false;
          } else {
            const error = response.status
              ? response.message
              : convertErrorMsgHandler(response.errors);
            $toast.error(error);
          }
        })
        .catch((error) => {
          console.log(error);
        });
    },
  },
};
</script>
<style scoped src="./my-account.css" />