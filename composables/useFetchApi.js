import { useAuthStore } from "@/store/auth";

// const baseUrl = 'https://api.salonnz.com/api/admin';
// const baseUrl = 'http://127.0.0.1:8000/api/admin';
const baseUrl = 'http://127.0.0.1:8000/api/admin';
// const baseUrl = 'https://salonnz-api-dev-cleaned-production-962b.up.railway.app/api/admin';

export default async function useFetchApi(
  url,
  options = {}
) {
  const store = useAuthStore();
  let token = '';
  let client_id = '';
  if(store && store.isLoggedIn){
    token = store.token;
    client_id = store.client_id;
  }

  return $fetch(`${baseUrl + url}`, {
    method: options.method || "GET",
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${token}`,
      'X-Client-Id': client_id,
      Accept: "application/json",
    },
  });
}