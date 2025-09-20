import useFetchApi from "./useFetchApi";
import { convertErrorMsgHandler } from "@/utils/convertErrorMsg";

export default function usePackage() {
  const getPackageList = () =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/package/list`, {
          method: "GET",
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const getPackageListOptimized = () =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/package/getList`, {
          method: "GET",
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const createPackage = (packageInfo) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/package/create", {
          method: "POST",
          body: JSON.stringify(packageInfo),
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

  const updatePackage = (packageInfo) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/package/update", {
          method: "POST",
          body: JSON.stringify(packageInfo),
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

  const deletePackage = (id) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/package/delete", {
          method: "POST",
          body: JSON.stringify({ package_id: id }),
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

  const getPurchasePackage = () =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/package/get_purchased_package`, {
          method: "GET",
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  return { getPackageList, getPackageListOptimized, createPackage, updatePackage, deletePackage, getPurchasePackage };
}