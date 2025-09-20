import useFetchApi from "./useFetchApi";
import { convertErrorMsgHandler } from "@/utils/convertErrorMsg";

export default function useblockTimeBusinessHours() {
  const businessHoursCreate = (data) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(
          `/block_time_for_business_hours/create`,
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

    const getByDate = (data) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/block_time_for_business_hours/getByDate`, {
          method: "POST",
          body: JSON.stringify(data),
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

    const businessHoursUpdate = (data) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(
          `/block_time_for_business_hours/update`,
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

  return { businessHoursCreate, getByDate, businessHoursUpdate };
}
