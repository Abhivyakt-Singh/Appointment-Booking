import useFetchApi from "./useFetchApi";
import { convertErrorMsgHandler } from "@/utils/convertErrorMsg";

// const baseUrl = 'https://api.salonnz.com/api';
const baseUrl = 'http://127.0.0.1:8000/api';
// const baseUrl = 'https://salonnz-api-dev-cleaned-production-962b.up.railway.app/api';

export default () => {
  const uploadmage = (data) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await $fetch(`${baseUrl + '/image-upload'}`, {
          method: "POST",
          body: data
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
    uploadmage
  };
};
