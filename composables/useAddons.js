import useFetchApi from "./useFetchApi";
import { convertErrorMsgHandler } from "@/utils/convertErrorMsg";

export default function useAddons() {
  const createAddons = (addonsInfo) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/addons/create", {
          method: "POST",
          body: JSON.stringify(addonsInfo),
        });
        resolve(
          response.status
            ? response
            : {
              ...response,
              errors: response.errors
                ? convertErrorMsgHandler(response.errors)
                : undefined,
            }
        );
      } catch (error) {
        reject(error);
      }
    });

  const updateAddons = (addonsInfo) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/addons/update", {
          method: "POST",
          body: JSON.stringify(addonsInfo),
        });
        resolve(
          response.status
            ? response
            : {
              ...response,
              errors: response.errors
                ? convertErrorMsgHandler(response.errors)
                : undefined,
            }
        );
      } catch (error) {
        reject(error);
      }
    });

  const getAddonsList = () =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/addons/list`, {
          method: "GET",
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const showAddonsById = (id) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/addons/show`, {
          method: "POST",
          body: JSON.stringify({ addons_id: id }),
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const deleteAddons = (id) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/addons/delete", {
          method: "POST",
          body: JSON.stringify({ addon_id: id }),
        });
        resolve(
          response.status
            ? response
            : {
              ...response,
              errors: response.errors
                ? convertErrorMsgHandler(response.errors)
                : undefined,
            }
        );
      } catch (error) {
        reject(error);
      }
    });

  return {
    getAddonsList,
    showAddonsById,
    createAddons,
    updateAddons,
    deleteAddons,
  };
}