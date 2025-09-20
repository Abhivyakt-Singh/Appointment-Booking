<template>
  <div v-ripple :class="team?.id === item?.id && !isMobile && 'left-list-selected'" style="padding: 0 1rem"
    class="client__list">
    <div class="client-list divider" @click="emit('getClickID', item?.id)">
      <div class="client-avatar">
        <img v-if="item.image" class="avatar-img" :src="item.image" alt="Image" />
        <h1 class="capitalize-first" v-else>{{ item.name.at() }}</h1>
      </div>
      <div class="client-info">
        <h3 :style="mobileClientNameText" class="client-name capitalize-first">
          {{ item.name }}
        </h3>
        <p :style="mobileClientEmailText" class="client-email">
          {{ item.email }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { isMobileFun } from "@/utils/isMobile";
const isMobile = isMobileFun();

const emit = defineEmits(["getClickID"]);

const props = defineProps({
  item: { type: Object },
  team: { type: Object },
  mobileClientNameText: { type: String },
  mobileClientEmailText: { type: String },
});
</script>

<style>
.client__list:hover {
  background-color: #eef3ff;
}

.capitalize-first::first-letter {
  text-transform: uppercase !important;
}
</style>
<style scoped src="../../../pages/client/client.css" />