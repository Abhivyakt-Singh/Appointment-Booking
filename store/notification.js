import { defineStore } from 'pinia';
import { ref } from 'vue';
import useNotification from '@/composables/useNotification';

export const useNotificationStore = defineStore('notification', () => {
  const notifications = ref([]);
  const unreadCount = ref(0);

  const { getNotification } = useNotification();

  const fetchNotifications = async () => {
    const notificationItem = await getNotification();
    notifications.value = notificationItem.user;
    updateUnreadCount();
  };

  const updateUnreadCount = () => {
    unreadCount.value = notifications.value.filter(notification => notification.status === 'unread').length;
  };

  return { notifications, unreadCount, fetchNotifications, updateUnreadCount };
});
