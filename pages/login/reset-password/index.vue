<template>
  <div class="login">
    <div class="logo-container">
      <img src="~/assets/images/salonnz2.png" alt="" class="logo" />
      <img src="~/assets/images/salon-logo.png" alt="" class="logo-name" />
    </div>
    <v-card>
      <div class="logo-head">
        <h1 class="head">Enter New Password</h1>
      </div>

      <form @submit.prevent="login">
        <label class="form_label"></label>
        <v-text-field class="details-input mb-5" v-model.trim="loginInfo.password" required type="password"
          density="comfortable" color="#002478" label="New Password" variant="outlined"></v-text-field>
        <label class="form_label"></label>
        <v-text-field class="details-input" v-model.trim="loginInfo.confirm" required type="password"
          density="comfortable" color="#002478" label="Confirm New Password" variant="outlined"></v-text-field>

        <div class="btn-contain">
          <v-btn type="submit" block class="login-btn">CONTINUE</v-btn>
        </div>
      </form>
    </v-card>
  </div>
</template>

<script setup>
import { useAuthStore } from "~/store/auth";

definePageMeta({ layout: false });

const { $toast, $router } = useNuxtApp();
const authStore = useAuthStore();
const router = useRouter();

const loginInfo = ref({
  token: '',
  password: "",
  confirm: ""
});

function login() {
  if (loginInfo.value.password !== '' && loginInfo.value.password === loginInfo.value.confirm) {
    authStore.resetPassword(loginInfo).then((response) => {
      if (response.status) {
        $toast.success(response.message);
        router.push("/login");
      } else {
        const error = response.status ? response.message : convertErrorMsgHandler(response.errors);
        $toast.error(error);
      }
    })
      .catch((error) => {
        console.log(error);
      });
  } else {
    $toast.error('Password Mismatch');
  }
}

onBeforeMount(async () => {
  if (router.currentRoute.value.query.token && router.currentRoute.value.query.token != '') {
    loginInfo.value.token = router.currentRoute.value.query.token;
  } else {
    $toast.success('Provided link in incorrect');
    $router.back();
  }
});
</script>

<style scoped>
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
  margin-bottom: 0.1em;
}

.logo-head {
  text-align: center;
  margin-bottom: 3rem;
}

.v-card {
  padding: 1rem 4rem;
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
  margin-top: 3.5rem;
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