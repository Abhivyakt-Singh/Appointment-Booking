<template>
  <!-- Staff Card for Day view type -->
  <div v-if="calendarStore.viewType === 'Day'" class="staff-container">
    <!-- Display staff avatar if available -->
    <div v-show="item.image" class="staff-avatar-container">
      <img :src="item.image" class="staff-avatar" loading="lazy" />
    </div>
    <!-- Display staff initial if avatar is not available -->
    <h2 v-show="!item.image" class="staff-name-container">{{ item.name?.[0]?.toUpperCase() }}</h2>
    <h5 class="staff-name">
      {{ truncateAndCapitalizeName(item?.name, 12) }}
    </h5>
  </div>

  <!-- Staff Card for other view types -->
  <div v-else class="staff-container">
    <div class="container">
      <h5 class="staff-name">{{ item?.date }}</h5>
      <p class="staff-sm-text">1 Appointment</p>
    </div>
  </div>
</template>

<script>
import { useCalendar } from '~/store/calendar';

export default {
  data() {
    return {
      calendarStore: useCalendar()
    }
  },
  props: {
    item: { type: Object, required: true }
  },
  methods: {
    // Function to truncate and capitalize the name
    truncateAndCapitalizeName(name, maxChars) {
      // Check if name exists and is a string
      if (typeof name !== 'string') return '';

      // Check if the name is longer than the maximum characters
      if (name.length <= maxChars) {
        return name.charAt(0).toUpperCase() + name.slice(1); // Capitalize first letter
      } else {
        const truncatedName = name.slice(0, maxChars);
        return `${truncatedName.charAt(0).toUpperCase() + truncatedName.slice(1)}...`; // Capitalize and truncate
      }
    }
  }
}
</script>

<style scoped>
.staff-name-container {
  border-radius: 100%;
  padding: 5px;
  width: 5rem;
  height: 5rem;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(-135deg, rgb(238, 238, 238), rgb(216, 216, 216))
}

.staff-avatar-container {
  border: .1rem solid #002478;
  width: 5rem;
  height: 5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10rem;
}

.staff-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  column-gap: 0.5rem;
  min-width: 10rem;
  flex: 1;
  padding: .6rem 0;
}

.staff-avatar {
  height: 4rem;
  width: 4rem;
  border-radius: 10rem;
}

.container {
  display: flex;
  align-items: center;
  flex-direction: column;
  justify-content: center;
  height: 4rem;
}

.staff-name {
  color: #002478;
  font-weight: 500;
  font-size: 1.3rem;
  align-items: center;
  display: flex
}

.staff-sm-text {
  color: #566a7f;
  margin-top: .2rem;
  font-weight: 500;
  font-size: 1rem;
}

@media (max-width:950px) {
  .staff-name-container {
    width: 4rem;
    height: 4rem;
    font-size: 1.5rem;
  }

  .staff-avatar-container {
    height: 4rem;
    width: 4rem;
  }

  .staff-avatar {
    height: 3.5rem;
    width: 3.5rem;
  }

  .staff-name {
    color: #002478;
    font-weight: 500;
    font-size: 1rem;
  }
}
</style>