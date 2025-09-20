import useFetchApi from "./useFetchApi";
import { convertErrorMsgHandler } from "@/utils/convertErrorMsg";

export default function usePromoCode() {
  const getPromoCodeList = () =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/promocode/list`, {
          method: "GET",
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

  const createPromoCode = (promoCodeInfo) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/promocode/create", {
          method: "POST",
          body: JSON.stringify(promoCodeInfo),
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

  const showPromoCodeById = (promocodeId) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/promocode/show", {
          method: "POST",
          body: JSON.stringify({ promocode_id: promocodeId }),
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const updatePromoCode = (promoCodeInfo) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/promocode/update`, {
          method: "POST",
          body: JSON.stringify(promoCodeInfo),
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

  const deletePromoCodeById = (promocodeId) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/promocode/delete", {
          method: "POST",
          body: JSON.stringify({ promocode_id: promocodeId }),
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
    getPromoCodeList,
    createPromoCode,
    showPromoCodeById,
    updatePromoCode,
    deletePromoCodeById,
  };
}