import useFetchApi from "./useFetchApi";
import { convertErrorMsgHandler } from "@/utils/convertErrorMsg";

export default () => {
  const createResource = (resourceInfo) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/resource/create", {
          method: "POST",
          body: JSON.stringify(resourceInfo),
        });
        resolve(
          response.status
            ? response
            : {
              ...response,
              errors: convertErrorMsgHandler(response.errors),
            }
        );
      } catch (error) {
        reject(error);
      }
    });

  const updateResource = (resourceInfo) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/resource/update", {
          method: "POST",
          body: JSON.stringify(resourceInfo),
        });
        resolve(
          response.status
            ? response
            : {
              ...response,
              errors: convertErrorMsgHandler(response.errors),
            }
        );
      } catch (error) {
        reject(error);
      }
    });

  const getResourceList = () =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(
          "/resource/list",
          {
            method: "GET",
          }
        );
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });
  const showResourceById = async (id) => {
    try {
      let res = await useFetchApi("/resource/show", {
        method: "POST",
        body: JSON.stringify(id),
      });
      return res;
    } catch (error) {
      console.log(error);
    }
  };

  const deleteResourceById = (id) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/resource/delete", {
          method: "POST",
          body: JSON.stringify(id),
        });
        resolve(
          response.status
            ? response
            : {
              ...response,
              errors: convertErrorMsgHandler(response.errors),
            }
        );
      } catch (error) {
        reject(error);
      }
    });

  return {
    createResource,
    getResourceList,
    updateResource,
    showResourceById,
    deleteResourceById,
  };
};