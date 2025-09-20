import useFetchApi from "./useFetchApi";
import { convertErrorMsgHandler } from "@/utils/convertErrorMsg";

export default () => {
  const createServiceCategory = (serviceCategoryInfo) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(
          "/serviceCategory/create",
          {
            method: "POST",
            body: serviceCategoryInfo,
          }
        );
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
    createServiceCategory,
  };
};