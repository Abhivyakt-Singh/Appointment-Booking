<!-- Mobile Header Component -->
<!-- Provides a responsive header with back navigation, title, counts and action buttons -->
<template>
  <div class="header-container" style="justify-content: center">
    <div v-if="blank" class="flex-eq">{{ blank }}</div>

    <!-- Back button section with different variants -->
    <div {{ back }} v-if="back" class="flex-eq">
      <v-icon icon="mdi-keyboard-backspace" class="back-arrow" color="#566A7F" />
    </div>
    
    <!-- State-managed back button -->
    <div v-if="stateBack" @click="childClick">
      <v-icon icon="mdi-keyboard-backspace" class="back-arrow" color="#566A7F" />
    </div>
    
    <!-- Router link back button -->
    <div v-else class="flex-eq" v-if="toPage">
      <NuxtLink :to="`${toPage}`">
        <v-icon icon="mdi-keyboard-backspace" class="back-arrow" color="#566A7F" />
      </NuxtLink>
    </div>

    <!-- Header title section with optional count indicator -->
    <div :style="customStyle" class="header-top client-gray-text-header">
      <h5 class="gray-text client-gray-text capitalize-first">{{ title }}</h5>
      <div v-if="count" class="-round-indicator">
        <span class="-round-indicator-text">{{ count }}</span>
      </div>
    </div>

    <!-- Close button section -->
    <div v-if="fromPage" class="flex-eq flex-end">
      <NuxtLink :to="`${fromPage}`" v-if="fromPage">
        <v-icon icon="mdi-close" class="back-arrow" color="#566A7F" />
      </NuxtLink>
    </div>

    <!-- Edit button section -->
    <div v-if="edit" class="flex-eq flex-end">
      <NuxtLink :to="`${edit}`" v-if="edit" class="edit">
        <v-icon icon="mdi-pencil" size="22" color="#002478" />
      </NuxtLink>
    </div>

    <div v-if="blank_end" class="flex-eq" />
  </div>
</template>

<script>
export default {
  props: {
    title: { type: String, required: true },     // Header title text
    count: { type: String, required: true },     // Count indicator value
    toPage: { type: String, required: true },    // Back navigation route
    fromPage: { type: String, required: true },  // Close button navigation route
    edit: { type: String, required: true },      // Edit button navigation route
    blank: { required: true },                   // Start blank space control
    blank_end: { required: true },               // End blank space control
    back: { required: true },                    // Back button control
    stateBack: { type: Boolean, require: false }, // State-managed back button control
    customStyle: { type: String },               // Custom styling options
  },
  methods: {
    // Emit event to parent for state management
    childClick() {
      this.$emit("update-child", "calender");
    },
  },
};
</script>

<style scoped>
.header-container {
  display: none;
}

.edit {
  border: 0.1rem solid var(--blue-font);
  display: inline-block;
  box-shadow: var(--shadow);
  color: var(--blue-font);
  padding: 0.5rem 1.3rem;
  border-radius: 8px;
}

@media (max-width: 950px) {
  .header-container-main {
    background-color: orange;
    position: sticky;
    top: 0;
    left: 0;
    right: 0;
    z-index: 111;
  }

  .header-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.8rem 1rem;
    position: sticky;
    top: 0;
    left: 0;
    right: 0;
    z-index: 111;
    background-color: #fff;
  }

  .-round-indicator {
    height: 2.2rem !important;
    width: 2.2rem !important;
  }

  .header-top {
    padding: 0.5rem;
    text-align: center;
    flex: 8;
    display: flex;
    justify-content: center;
    column-gap: .8rem;
    align-items: center;
  }

  .header-top>h5 {
    color: var(--primary-color);
    font-size: var(--font-size-semi-large);
    font-weight: var(--font-weight-semibold);
  }

  .back-arrow {
    font-size: 2.2rem;
  }

  .flex-eq {
    flex: 1 !important;
  }

  .flex-end {
    display: flex;
    justify-content: flex-end;
    align-items: center;
  }
}
</style>
