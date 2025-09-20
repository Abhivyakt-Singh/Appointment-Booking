<template>
  <div class="main">
    <template v-if="pageLoaded">
      <div class="logo-container-main">
        <div class="logo-center">
          <img src="~/assets/images/salonnz2.png" alt="" class="logo" />
          <p class="logo-title">Salonnz</p>
          <v-progress-circular color="#002478" indeterminate />
        </div>
      </div>
    </template>
    <template v-else>
      <div class="login">
        <v-card>
          <div class="logo-container">
            <img src="~/assets/images/salonnz2.png" alt="" class="logo" />
            <img src="~/assets/images/salon-logo.png" alt="" class="logo-name" />
          </div>
          <div class="logo-head">
            <h1 class="head">Welcome to Salonnz!</h1>
            <p class="subHeading">
              Please sign-in to your account and start the adventure
            </p>
          </div>
          <form @submit.prevent="login">
            <v-text-field class="details-input mb-5" v-model.trim="loginInfo.email" type="email" density="comfortable"
              color="#002478" label="E-mail" variant="outlined"
              :rules="[(v) => !!v || 'Email is required!', v => /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(v) || 'Invalid Email address']"></v-text-field>

            <div class="password-input">
              <v-text-field class="details-input" v-model.trim="loginInfo.password"
                :type="showPassword ? 'text' : 'password'" density="comfortable" color="#002478" label="Password"
                variant="outlined" :rules="[(v) => !!v || 'Password is required']"></v-text-field>
              <div class="icon-box">
                <v-icon icon="mdi-eye" size="24" color="#566A7F" @click="showPassword = true"
                  v-if="!showPassword"></v-icon>
                <v-icon icon="mdi-eye-off" size="24" color="#566A7F" @click="showPassword = false"
                  v-if="showPassword"></v-icon>
              </div>
            </div>
            <div class="check_box">
              <v-checkbox label="Remember Me"></v-checkbox>
              <NuxtLink to="/login/forgot-password"> Forgot password? </NuxtLink>
            </div>
            <div class="btn-contain">
              <v-btn type="submit" block class="login-btn" :loading="loginLoader">Login</v-btn>
            </div>
          </form>
        </v-card>
      </div>
    </template>
  </div>
</template>

<script setup>
import { useToasterStore } from "@/store/toaster";
import { useAuthStore } from "~/store/auth";

useHead({ title: "Login" });

const { tokenMutation } = useToken()
const authStore = useAuthStore();
const router = useRouter();
const toasterStore = useToasterStore();

const fcm_token = ref('')
const showPassword = ref(false);
const pageLoaded = ref(true);
const loginLoader = ref(false);
const loginInfo = ref({
  email: "",
  password: "",
});

const sendToken = async (id) => {
  await tokenMutation({
    user_id: id,
    device_token: fcm_token.value
  });
}

window.onload = function () {
  pageLoaded.value = false;
};

window.addEventListener('message', (event) => {
  const message = event.data;
  if (message && message.type === 'CHANGE_STATE') {
    fcm_token.value = message.data;
  }
});

const showToastFun = (message) => {
  toasterStore.error({ text: message });
};

function login() {
  loginLoader.value = true;
  if (!loginInfo.value.email || !loginInfo.value.password) {
    showToastFun("Please fill in all the required fields");
    loginLoader.value = false;
    return;
  }

  //Email Validation
  let validRegex =
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
  if (loginInfo.value.email != "" && !loginInfo.value.email.match(validRegex)) {
    showToastFun("Email is not valid");
    loginLoader.value = false;
    return;
  }
  authStore.login(loginInfo).then((res) => {
    if (!res.status) {
      showToastFun("Invalid Password!");
      loginLoader.value = false;
      return;
    }
    authStore.makeLogin(res);
    const data = authStore?.$state?.user;
    const tokenArr = data.fcm_token ? JSON.parse(data?.fcm_token) : '';
    if (!tokenArr?.includes(fcm_token)) {
      sendToken(data?.id)
    }
    router.push("/")
  })
    .catch((error) => {
      showToastFun("Invalid Email/Password");
      loginLoader.value = false;
    });
}

onBeforeMount(() => {
  if (authStore.isLoggedIn && authStore.token) {
    router.push("/");
  }
});

onMounted(() => {
  if (document.readyState === "complete") {
    pageLoaded.value = false;
  }
})
</script>

<style scoped>
.password-input {
  position: relative;
}

.icon-box {
  position: absolute;
  right: 1rem;
  bottom: 1.3rem;
}

.main {
  width: 100%;
  height: 100vh;
  background-color: var(--background-color);
}

.login {
  width: 40rem;
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  left: 50%;
}

.logo {
  width: 4.375rem;
}

.v-card {
  box-shadow: var(--shadow);
}

.logo-name {
  width: 12.5rem;
}

.logo-container {
  display: flex;
  column-gap: 1.6rem;
  align-items: center;
  justify-content: center;
  margin: 1rem auto 3rem auto;
}

.head {
  color: var(--blue-font);
  margin-bottom: 0.1em;
}

.subHeading {
  font-size: 1.2rem;
}

.logo-head {
  text-align: center;
  margin-bottom: 3rem;
}

.v-card {
  padding: 4.5rem 4rem;
  border-radius: 15px;
  background-color: var(--card-background-color) !important;
}

.check_box {
  display: flex;
  justify-content: center;
  align-items: center;
}

.v-selection-control--density-default {
  --v-selection-control-size: 2rem;
}

.login-btn {
  background-color: var(--blue-font);
  color: var(--white);
  font-size: 1.2rem;
}

.v-input--density-comfortable {
  --v-input-padding-top: 16px !important;
  font-weight: 600 !important;
  font-size: 1.2rem !important;
}

.loader-container {
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.logo-container-main {
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.logo-center {
  display: flex;
  flex-direction: column;
  row-gap: 1rem;
  align-items: center;
  justify-content: center;
}

.logo-title {
  color: var(--primary-color);
  font-size: 1.4rem;
  font-weight: 600;
}

@media (max-width: 950px) {
  .main {
    width: 100%;
    height: 100vh !important;
  }

  .logo-name {
    display: none;
  }

  .v-card {
    box-shadow: none;
    height: 100vh;
  }

  .login {
    width: 100%;
    position: static;
    top: 0;
    transform: none;
    left: 0;
  }

  .v-card {
    padding: 1rem 1.5rem;
  }

  .btn-contain {
    position: fixed;
    bottom: 2rem;
    left: 1rem;
    right: 1rem;
  }

  .logo {
    width: 5.563rem;
  }
}
</style>