<template>
  <div class="main">
    <div class="login">
      <v-card>
        <div class="logo-container">
          <img src="~/assets/images/salonnz2.png" alt="" class="logo" />
          <img src="~/assets/images/salon-logo.png" alt="" class="logo-name" />
        </div>
        <div class="logo-head">
          <h1 class="head">Forgot Password ?</h1>
          <p class="para">
            Enter your Email and we’ll send you instructions to reset your password
          </p>
        </div>

        <form @submit.prevent="login">
          <v-text-field class="details-input mb-5" v-model.trim="loginInfo.email" required type="email"
            density="comfortable" color="#002478" label="Email Id" variant="outlined"></v-text-field>

          <div class="btn-contain">
            <v-btn type="submit" block class="login-btn">SEND RESET LINK</v-btn>
          </div>
          <div class="para-navi">
            <NuxtLink to="/login">
              <p>Back to login</p>
            </NuxtLink>
          </div>
        </form>
      </v-card>
    </div>
  </div>
</template>

<script setup>
import { useAuthStore } from "~/store/auth";

definePageMeta({ layout: false });

const { $toast } = useNuxtApp();
const authStore = useAuthStore();
const router = useRouter();

const loginInfo = ref({
  email: "",
});

function login() {
  authStore
    .forgetPassword(loginInfo)
    .then((response) => {
      if (response.status) {
        $toast.success(response.message);
        router.push("/login/resetEmail");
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
}
</script>

<style scoped>
.main {
  width: 100%;
  height: 100vh;
  background-color: var(--background-color);
}

.para {
  color: #566a7f;
  font-size: 1.2rem;
  width: 266px;
  margin: 10px auto 0 auto;
}

.para-navi {
  color: var(--blue-font);
  text-align: center;
  margin-top: 1.25rem;
}

.login {
  width: 40rem;
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  left: 50%;
  height: 535px;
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

.logo-head {
  text-align: center;
  margin-bottom: 3rem;
}

.v-card {
  padding: 4.5rem 4rem;
  border-radius: 15px;
  background-color: var(--card-background-color) !important;
}

.v-selection-control--density-default {
  --v-selection-control-size: 2rem;
}

.login-btn {
  background-color: var(--blue-font);
  color: var(--white);
  font-size: 1.2rem;
  margin-top: 12rem;
}

@media (max-width: 950px) {
  .logo-name {
    display: none;
  }

  .v-card {
    box-shadow: none;
  }

  .login {
    width: 100%;
    position: static;
    top: 0;
    transform: none;
    left: 0;
    margin-top: 5rem;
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