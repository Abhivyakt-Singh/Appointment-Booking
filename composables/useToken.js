import { convertErrorMsgHandler } from "@/utils/convertErrorMsg";
import useFetchApi from "./useFetchApi";

export default function useToken() {
  const tokenMutation = (data) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(
          "/save_device_token",
          {
            method: "POST",
            body: data,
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
    tokenMutation,
  };
}