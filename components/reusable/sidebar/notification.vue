<!-- Notification Sidebar Component -->
<!-- Displays notifications in a sidebar with grouping by date and read/unread status management -->
<template>
  <div v-if="CalendarStore.showNotification" class="side-bar-container staff-sidebar appointment-sidebar">
    <v-card style="height: 100vh; display: flex; flex-direction: column;">
      <div class="sidebar-header">
        <!-- Button to close this notification sidebar -->
        <v-icon @click="handleCurrentViewClick('calendar')" icon="mdi-keyboard-backspace" size="24" color="#566A7F" />

        <p class="card-title-text">Notification</p>

        <!-- Three-dot menu for notification actions -->
        <div class="icon" ref="dropdownMenu" @click="toggleDropdown">
          <!-- Three dots created using divs -->
          <div class="icon-three one" />
          <div class="icon-three" />
          <div class="icon-three three" />
          <!-- Dropdown menu for notification actions -->
          <div v-if="showDropdown" class="dropdown-menu">
            <!-- To mark all notifications as read -->
            <div class="dropdown-item" @click.stop="handleMarkAllAsRead">Mark as all Read</div>
          </div>
        </div>
      </div>

      <div class="sidebar-card-content" style="flex: 1; width: 100%;">
        <div class="sidebar-container"
          style="height: 100%; display: flex; flex-direction: column; justify-content: flex-start; padding-top: 20px;">
          <!-- Display loader while fetching notifications -->
          <div v-if="notifyLoading" class="loading-phase">
            <v-progress-circular class="loader" :size="30" :width="3" indeterminate />
          </div>
          <!-- Notifications list grouped by date -->
          <div v-else-if="orderedDates.length > 0" class="mapping-notify">
            <div v-for="date in orderedDates" :key="date">
              <!-- Date header with formatted display -->
              <h2 class="date">{{ formatDateDisplay(date) }}:</h2>
              <!-- Notification cards for current date -->
              <div class="notification-card">
                <Card v-for="(notification, index) in sortedNotifications(groupedNotifications[date])" :key="index"
                  :id="notification.id" :imageType="notification.type" icon="mdi:clock-outline"
                  :text="notification.title" :subText="notification.description"
                  :time="formatTime(notification.created_at)" :status="notification.status" :url="notification.url"
                  @status-updated="updateNotificationStatus" />
              </div>
            </div>
          </div>

          <!-- If there's no notification, display a message -->
          <div v-else-if="!orderedDates.length > 0" class="d-flex ai-c ju-c bell-notification-container">
            <v-icon icon="mdi mdi-bell" size="44" color="#566A7F" />
            <h5>No Notifications yet</h5>
          </div>
        </div>
      </div>
    </v-card>
  </div>
</template>

<script setup>
import moment from 'moment';
import Card from "../../calendar-header/card";
import useNotification from '@/composables/useNotification';
import { useNotificationStore } from '~/store/notification.js';
import { useCalendar } from "~/store/calendar";

const props = defineProps({
  currentView: { type: String, required: false },
  currentViewBack: { type: String },
  context: { type: String },
});

const CalendarStore = useCalendar();
const notificationStore = useNotificationStore();
const { getNotification, markAllNotificationsAsRead } = useNotification();

const emit = defineEmits(["current-view-update"]);

const showDropdown = ref(false);  // State to track dropdown visibility
const dropdownMenu = ref(null);  // Used in the handleOutsideClick function to check if clicks occur outside the dropdown menu, and close the dropdown if so.
const notifyLoading = ref(false);  // State to track loading while fetching notifications
const notifications = ref([]);  // Stores fetched notifications
const groupedNotifications = ref({});  // Data structure for organizing notifications by date and is central to the component's functionality for displaying, sorting, and managing notification states

// Function to add click listner on the document to close the notification sidebar if the click is outside of it.
const addClickListener = () => {
  document.addEventListener('click', handleOutsideClick);
};

// Function to remove click listener
const removeClickListener = () => {
  document.removeEventListener('click', handleOutsideClick);
};

// Dropdown visibility toggle
const toggleDropdown = () => {
  showDropdown.value = !showDropdown.value;
  if (showDropdown.value) {
    addClickListener();
  } else {
    removeClickListener();
  }
};

// Handle clicks outside dropdown to close it
const handleOutsideClick = (event) => {
  if (dropdownMenu.value && !dropdownMenu.value.contains(event.target)) {
    showDropdown.value = false;
    removeClickListener();
  }
};

// Navigation handler
const handleCurrentViewClick = (params) => {
  CalendarStore.showNotification = !CalendarStore.showNotification;
  emit("current-view-update", params);
};

// Time formatting utilities
const formatTime = (dateString) => {
  const date = new Date(dateString);
  return moment(date).format('hh:mm A');
};

// Date display formatting with Today/Yesterday logic
const formatDateDisplay = (date) => {
  const todayDate = moment().startOf('day');
  const yesterdayDate = moment().subtract(1, 'days').startOf('day');

  if (moment(date).isSame(todayDate, 'day')) {
    return 'Today ' + moment(date).format('dddd, MMMM D, YYYY');
  } else if (moment(date).isSame(yesterdayDate, 'day')) {
    return 'Yesterday ' + moment(date).format('dddd, MMMM D, YYYY');
  } else {
    return moment(date).format('dddd, MMMM D, YYYY');
  }
};

// Sort notifications by creation date (newest first)
const sortedNotifications = (group) => {
  return group.sort((a, b) => {
    const dateA = moment(a.created_at);
    const dateB = moment(b.created_at);
    if (dateA.isBefore(dateB)) return 1;
    if (dateA.isAfter(dateB)) return -1;
    return 0;
  });
};

// Computed property for ordered dates with Today/Yesterday prioritization
const orderedDates = computed(() => {
  const todayDate = moment().startOf('day').format('YYYY-MM-DD');
  const yesterdayDate = moment().subtract(1, 'days').startOf('day').format('YYYY-MM-DD');
  const dates = Object.keys(groupedNotifications.value);
  dates.sort((a, b) => moment(b).diff(moment(a)));

  const todayIndex = dates.indexOf(todayDate);
  const yesterdayIndex = dates.indexOf(yesterdayDate);

  if (todayIndex > -1) {
    dates.splice(todayIndex, 1);
    dates.unshift(todayDate);
  }
  if (yesterdayIndex > -1) {
    dates.splice(yesterdayIndex, 1);
    dates.splice(1, 0, yesterdayDate);
  }
  return dates;
});

// Update single notification status
const updateNotificationStatus = (id) => {
  for (const date in groupedNotifications.value) {
    const notification = groupedNotifications.value[date].find(notif => notif.id === id);
    if (notification) {
      notification.status = 'read';
    }
  }
};

// Mark all notifications as read
const handleMarkAllAsRead = async () => {
  try {
    await markAllNotificationsAsRead();
    await notificationStore.fetchNotifications();
    for (const date in groupedNotifications.value) {
      groupedNotifications.value[date].forEach(notification => {
        notification.status = 'read';
      });
    }
    showDropdown.value = false;
  } catch (error) {
    console.error('Error marking all notifications as read:', error);
  }
};

// Fetch and group notifications
const fetchNotifications = async () => {
  try {
    notifyLoading.value = true;
    const response = await getNotification();
    notifications.value = response.user;

    // Group notifications by date
    const grouped = {};
    notifications.value.forEach(notification => {
      const dateKey = moment(notification.created_at).format('YYYY-MM-DD');
      if (!grouped[dateKey]) {
        grouped[dateKey] = [];
      }
      grouped[dateKey].push(notification);
    });

    groupedNotifications.value = grouped;
    notifyLoading.value = false;
  } catch (error) {
    notifyLoading.value = false;
    console.error('Error fetching notifications:', error);
  }
};

// Watch for sidebar visibility changes
watch(() => CalendarStore.showNotification, (newValue) => {
  if (newValue) {
    fetchNotifications();
  }
});

// Fetch notifications on component mount
onMounted(() => {
  if (CalendarStore.showNotification) {
    fetchNotifications();
  }
});

// Remove click listener before this component unmounts (before closing notification sidebar)
onBeforeUnmount(() => {
  removeClickListener();
});
</script>

<style scoped src="../../../pages/new-appointment.css" />
<style scoped src="../../../pages/client/client.css" />
<style scoped>
.sidebar-header {
  position: relative;
  cursor: default;
}

.icon {
  display: flex;
  gap: 3px;
  height: 30px;
  width: 30px;
  border-radius: 50%;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.icon-three,
.icon-three.one,
.icon-three.three {
  height: 4px;
  width: 4px;
  border-radius: 50%;
  background-color: rgb(86, 106, 127);
}

.notification-card {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.mark-button {
  height: 2.5rem;
  display: grid;
  place-items: center;
  color: white;
  padding: 0 1rem;
  border-radius: 4px;
  background: #002478;
  position: relative
}

.loading-phase {
  height: 100%;
  display: grid;
  place-items: center;
}

.dropdown-item :deep(.iconify path) {
  color: #0009 !important;
}

.dropdown-menu {
  position: absolute;
  background: white;
  z-index: 10;
  top: calc(100% + 0rem);
  right: 1rem;
  background: white;
  width: 14rem;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.dropdown-item {
  padding: 10px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
  color: #000;
}

.mapping-notify {
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
  width: 90%;
  padding-bottom: 5rem;
}

.bell-notification-container {
  flex-direction: column;
  row-gap: 1rem;
}

.date {
  margin-bottom: .5rem
}

.sidebar-container {
  display: flex;
  justify-content: center;
  align-items: center;
}

.sidebar-container h5 {
  color: var(--primary-color);
  font-size: 1.6rem;
}

.admin-container {
  padding: 0.5rem 1rem;
}

.notification-dropdown {
  padding: 1rem;
  padding-top: 1rem;
}

.notification-dropdown p {
  font-size: 1.2rem;
}

.notification-dropdown h6 {
  font-size: 1rem;
  font-weight: 400;
}

.detail {
  padding: 1rem 0.5rem;
  margin-bottom: 0.5rem;
}
</style>