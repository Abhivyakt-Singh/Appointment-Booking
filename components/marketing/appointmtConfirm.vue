<template>
  <div class="overlay" v-if="isVisible">
    <div v-if="isVisible" class="side-bar-container staff-sidebar appointment-sidebar">
      <v-card style="height: 100vh">
        <div class="sidebar-header">
          <v-icon @click="$emit('close')" icon="mdi-keyboard-backspace" size="24" color="#566A7F"></v-icon>
          <p />
        </div>
        <div class="sidebar-card-content" v-if="props.item">
          <div class="sidebar-card-main">
            <div class="appointmtImgBox">
              <img :src="props.item.image" />
            </div>
            <h2 class="appintmtHeading">{{ props.item.title }}</h2>
            <p class="appintmtSubHeading">{{ props.item.body }}</p>
          </div>
        </div>
        <div class="select-service-btn-container">
          <v-btn color="#002478" class="select-service-btn btn-containined">
            <p>Resend</p>
          </v-btn>
        </div>
      </v-card>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  isVisible: Boolean,
  item: { type: Object },
});
</script>

<style scoped src="../../pages/new-appointment.css" />
<style scoped src="../../pages/client/client.css" />
<style scoped>
.appointmtImgBox {
  width: 100%;
  height: 24rem;
  padding: 0 3rem;
  margin-top: 3rem;
}

.appointmtImgBox img {
  width: 100%;
  height: 100%;
}

.appintmtHeading {
  font-size: var(--font-size-semi-large);
  font-weight: var(--font-weight-bold);
  color: var(--primary-color);
  text-align: center;
  margin-top: 2rem;
}

.appintmtSubHeading {
  font-size: var(--font-size-medium);
  font-weight: var(--font-weight-normal);
  color: var(--black-text-color);
  text-align: center;
  margin-top: 1rem;
}

.v-btn {
  letter-spacing: 0 !important;
}

:deep(.v-btn__content) {
  text-transform: capitalize;
}

.select-service-btn p {
  font-size: 1.2rem !important;
}

@media (max-width:950px) {
  .appointmtImgBox {
    height: 19rem;
    margin-top: 1rem;
  }
}
</style>