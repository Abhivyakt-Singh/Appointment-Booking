<!-- Notification Card Component -->
<!-- Displays individual notification items with read/unread status, time, and content -->
<template>
  <div class="card-main" :class="{ 'unread-card': status === 'unread' }" @click="handleClick">
    <!-- Notification timestamp -->
    <p>{{ time }}</p>
    
    <div class="card-box">
      <!-- Unread status indicator dot -->
      <div v-if="status === 'unread'" class="unread-dot" />
      
      <!-- Left section with notification icon -->
      <div class="left">
        <div class="icon-bg">
          <img src="../../assets/images/sidebar/calendars.svg" alt="Image description" />
        </div>
      </div>
      
      <!-- Right section with notification content -->
      <div class="right">
        <!-- Notification title -->
        <h4>{{ text }}</h4>
        
        <!-- Notification description with text truncation logic -->
        <h5 v-if="showFullText">{{ subText }}</h5>
        <h5 v-else-if="!showFullText">
          {{ truncateText(subText, 150) }}
          <!-- "View more" button for long descriptions -->
          <span 
            v-if="subText.length > 150" 
            style="margin-left: 5px; cursor: pointer; color: blue;"
            @click="showFullText = true"
          >
            View >>
          </span>
        </h5>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useNotificationStore } from '~/store/notification.js';
import useNotification from '@/composables/useNotification';

// Initialize stores and composables
const notificationStore = useNotificationStore();
const { markNotificationAsRead } = useNotification();

// Component props definition
const props = defineProps({
  id: Number,          // Unique identifier for the notification
  text: String,        // Notification title
  subText: String,     // Notification description
  time: String,        // Formatted time string
  status: String,      // Read/unread status
  url: String,         // Optional URL for notification click action
  imageType: Number,   // Type of notification icon to display
});

// Event emitter for status updates
const emits = defineEmits(['status-updated']);

// State for managing text expansion
const showFullText = ref(false);

// Utility function to truncate long text with ellipsis
const truncateText = (text, maxLength) => text.length > maxLength ? `${text.slice(0, maxLength)} ...` : text;

// Click handler for notification interactions
const handleClick = async (event) => {
  // Handle "View more" text expansion
  if (event.target.tagName === 'SPAN') {
    showFullText.value = true;
  } else {
    // Mark notification as read if currently unread
    if (props.status === 'unread') {
      await markNotificationAsRead(props.id);
      await notificationStore.fetchNotifications();
      emits('status-updated', props.id);
    }
    // Navigate to URL if provided
    if (props.url) {
      window.location.href = props.url;
    }
  }
};
</script>

<style scoped>
.view-link {
  margin-left: 5px;
  cursor: pointer;
  color: var(--primary-color);
  text-decoration: underline;
}

.unread-dot {
  height: 10px;
  min-width: 10px;
  border-radius: 35px;
  background-color: var(--primary-color);
  position: absolute;
  top: .5rem;
  right: 0;
}

.card-main {
  border-radius: 1.25rem;
  background: var(--card-background-color);
  border: 1px solid #f1f3f2;
  width: 100%;
  padding: 0.438rem 0.625rem 0.75rem 0.625rem;
  opacity: .6;
  cursor: pointer;
}

.card-main.unread-card {
  opacity: 1;
}

.card-box {
  display: flex;
  column-gap: 1rem;
  align-items: center;
  position: relative;
}

.icon-bg {
  width: 4rem;
  height: 4rem;
  border: 2px solid #fff;
  font-size: 1.9rem;
  font-weight: 600;
  border-radius: 50%;
  background: #002478;
  position: relative;
  right: 0 !important;
  top: 0 !important;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.right {
  flex: 1;
}

.icon-bg img {
  width: 50%;
  height: 50%;
  position: relative;
  left: -1px;
  object-fit: contain;
}

p {
  text-decoration: none;
  color: var(--primary-color);
  font-weight: 600;
  text-align: right;
  font-size: var(--font-size-x-small);
}

.unread-card p {
  font-weight: var(--font-weight-bold);
  color: var(--primary-color);
}

h4 {
  color: var(--primary-color);
  font-size: var(--font-size-medium);
  text-decoration: none;
  font-weight: var(--font-weight-semibold);
}

h5 {
  color: var(--text-black);
  text-decoration: none;
  color: black;
  font-size: 1rem;
  font-weight: var(--font-weight-normal);
}

.icons {
  position: absolute;
  top: 10px;
  left: 11px;
  color: var(--primary-color) !important;
}

.left {
  padding-left: 0.5rem;
}
</style>