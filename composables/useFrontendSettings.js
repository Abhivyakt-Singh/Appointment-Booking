import useFetchApi from "./useFetchApi";
import { convertErrorMsgHandler } from "@/utils/convertErrorMsg";

export default () => {
  const getFrontendSettings = () =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/front_end_booking_settings/list`, {
          method: "GET",
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const updateFrontendSettings = (info) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(
          `/front_end_booking_settings/update`,
          {
            method: "POST",
            body: JSON.stringify(info),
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

  return { getFrontendSettings, updateFrontendSettings };
};