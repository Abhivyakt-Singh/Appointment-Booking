import useFetchApi from "./useFetchApi";
import { convertErrorMsgHandler } from "@/utils/convertErrorMsg";

export default () => {
  const getPushNotification = () =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/push-notifications/`, {
          method: "GET",
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const createPushNotification = (info) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(
          `/push-notifications/create`,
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

  return {
    getPushNotification,
    createPushNotification
  };
};