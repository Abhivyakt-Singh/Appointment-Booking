<template>
  <div class="login">
    <div class="logo-container">
      <img src="~/assets/images/salonnz2.png" alt="" class="logo" />
      <img src="~/assets/images/salon-logo.png" alt="" class="logo-name" />
    </div>
    <v-card>
      <div class="resetImg">
        <img src="~/assets/images/resetEmail.png" alt="" class="logo" />
      </div>
      <div class="logo-head">
        <h1 class="head">Reset Email Sent</h1>
        <p class="para">
          Please check your inbox to reset your password. If you didn’t receive your email, please check your spam folder
        </p>
      </div>

      <form @submit.prevent="login">
        <div class="btn-contain">
          <div class="main">
            <div class="left">
              <NuxtLink to="/login/forgot-password">
                <p>Resend Password</p>
              </NuxtLink>
            </div>
            <div class="right">
              <p>00:25</p>
            </div>
          </div>
          <v-btn type="submit" block class="login-btn">CONTINUE</v-btn>
        </div>
      </form>
    </v-card>
  </div>
</template>

<script setup>
import { useAuthStore } from "~/store/auth";

definePageMeta({ layout: false });

const authStore = useAuthStore();
const router = useRouter();

const loginInfo = ref({
  email: "",
  password: "",
});

function login() {
  authStore
    .login(loginInfo)
    .then((_response) => router.push("/"))
    .catch((error) => console.log("API error", error));
}
</script>

<style scoped>
.main {
  display: flex;
  justify-content: space-between;
  margin-bottom: 1.563rem;
}

.main .left p {
  color: #0062ff;
  text-decoration: underline;
}

.main .right p {
  color: #0062ff;
}

.resetImg {
  text-align: center;
}

.para {
  color: #566a7f;
  width: 302px;
  margin: 0 auto;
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
  margin-bottom: 2rem;
}

.head {
  color: var(--blue-font);
  margin-top: 1.563rem;
  margin-bottom: 2.063rem;
}

.logo-head {
  text-align: center;
  margin-bottom: 3rem;
}

.v-card {
  padding: 1rem 4rem;
}

.check_box {
  display: flex;
  justify-content: center;
  align-items: center;
}

.v-selection-control--density-default {
  --v-selection-control-size: 2rem;
}

.form_label {
  color: var(--blue-font);
  font-size: 1.2rem;
  margin-bottom: 0.6rem;
  display: block;
}

.login-btn {
  background-color: var(--blue-font);
  color: var(--white);
  font-size: 1.2rem;
  margin-bottom: 2rem;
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