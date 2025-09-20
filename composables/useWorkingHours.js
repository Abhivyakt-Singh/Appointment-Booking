import useFetchApi from "./useFetchApi";
import { convertErrorMsgHandler } from "@/utils/convertErrorMsg";

export default () => {
  const updateWorkingHours = (data) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/staff/update_working_hours`, {
          method: "POST",
          body: JSON.stringify(data),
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

  const updateDayHourForStaff = (data) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/staff/updateDayHour`, {
          method: "POST",
          body: JSON.stringify(data),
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
    updateWorkingHours,
    updateDayHourForStaff
  };
};