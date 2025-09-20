import useFetchApi from "./useFetchApi";
import { convertErrorMsgHandler } from "@/utils/convertErrorMsg";

export default () => {
  const updateBusinessWorkingHour = (data) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/business_working_hour/update`, {
          method: "POST",
          body: JSON.stringify(data),
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const businessHourShift = (data) =>
  new Promise(async (resolve, reject) => {
    try {
      const response = await useFetchApi(`/business_working_hour/businessHourShift`, {
        method: "POST",
        body: JSON.stringify(data),
      });
      resolve(response);
    } catch (error) {
      reject(error);
    }
  });

  const updateDayHour = (data) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(
          `/business_working_hour/updateDayHour`,
          {
            method: "POST",
            body: JSON.stringify(data),
          }
        );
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
    updateBusinessWorkingHour,
    updateDayHour,
    businessHourShift
  };
};
