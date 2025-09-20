<template>
  <div class="services-container" v-for="(service, index) in isEditabled ? editData : data" :key="index">
    <h5 class="title capitalize-first" v-if="service.services.length">{{ service.name }}</h5>
    <div class="services-list" v-if="service.services.length">
      <div v-for="item in service.services" :key="item.id" v-ripple class="service-card">
        <div class="service-badge" />
        <div class="service-card-content">
          <div>
            <h5 class="capitalize-first">{{ item.name }}</h5>
            <p v-if="item.price_options">
              {{
                item.price_options[0].has_has_processing_time === 0
                  ? +item.price_options[0].duration +
                  +item.price_options[0].buffer_time
                  : +item.price_options[0].setup_time +
                  +item.price_options[0].processing_time +
                  +item.price_options[0].finish_time +
                  +item.price_options[0].buffer_time
              }}
              Min
            </p>
          </div>
          <span v-if="item.price_options">
            {{ businessState?.currency }}{{ item?.price_options?.[0]?.price }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  isEditabled: { type: Boolean, default: false },
  data: { type: Array, default: [] },
  editData: { type: Array, default: [] },
});

const businessState = ref('')

onBeforeMount(() => {
  const currency = localStorage.getItem("business");
  businessState.value = JSON.parse(currency || {});
});
</script>

<style scoped>
.title {
  color: #566a7f;
  font-size: 1.4rem;
}

.services-container {
  padding: 1rem 0;
}

.services-list {
  display: flex;
  align-items: center;
  padding: 1rem 0;
  row-gap: 1.5rem;
  column-gap: 3rem;
  flex-wrap: wrap;
}

.service-card {
  display: flex;
  align-items: stretch;
  column-gap: 0.4rem;
  cursor: pointer;
  border: 0.1rem solid #566a7f4a;
  border-radius: 0.4rem;
  width: 21%;
  height: 10rem;
}

.service-badge {
  width: 1rem;
  background-color: #ff9ad5;
  border-top-left-radius: 0.3rem;
  border-bottom-left-radius: 0.3rem;
}

.service-card-content {
  padding: 0.5rem 1rem;
  padding-right: 2rem;
  display: flex;
  flex-direction: column;
  row-gap: 1rem;
}

.service-card-content h5 {
  color: #444053;
  font-size: 1.2rem;
  font-weight: 600;
}

.service-card-content p {
  color: #566a7f;
  font-size: 1rem;
}

.service-card-content span {
  display: block;
  color: #002478;
  font-size: 1.4rem;
  font-weight: 700;
}

@media (max-width: 920px) {
  .location-main {
    column-gap: 1rem;
  }
}
</style>