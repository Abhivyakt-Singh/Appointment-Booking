import useFetchApi from "./useFetchApi";
import { convertErrorMsgHandler } from "@/utils/convertErrorMsg";

export default function useblockTimeStaffHours() {
  const staffHoursCreate = (data) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(
          `/block_time_for_staff_hours/create`,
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
  const createBlockTime = (data) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(
          `/block_time_for_staff/create`,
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

  const updateBlockTime = (data) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(
          `/block_time_for_staff/update`,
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

  return { staffHoursCreate, createBlockTime, updateBlockTime };
}