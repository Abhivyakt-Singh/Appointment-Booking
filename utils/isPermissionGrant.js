import { useAuthStore } from '@/store/auth';

export const isPermissionGrantHandler = (msg) => {
  const userStore = useAuthStore();

  if(userStore.permissions && userStore.permissions.includes(msg)){
    return true;
  }
  return false;
};