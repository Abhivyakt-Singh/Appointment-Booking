import useFetchApi from "./useFetchApi";
import { convertErrorMsgHandler } from "@/utils/convertErrorMsg";

export default function useGiftCard() {
  const createGiftCard = (giftCardInfo) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(
          "/giftcard/create",
          {
            method: "POST",
            body: JSON.stringify(giftCardInfo),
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

  const listGiftCard = () =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/giftcard/list", {
          method: "GET",
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const getGiftList = () =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/giftcard/getList", {
          method: "GET",
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const showGiftCard = (giftCardId) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(
          "/giftcard/show",
          {
            method: "POST",
            body: JSON.stringify({ giftcard_id: giftCardId }),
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

  const getGiftCardOccasion = () =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/giftcard/occasion", {
          method: "GET",
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const getGiftCardOccasionList = () =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/giftcard/occasionList", {
          method: "GET",
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const updateGiftCard = (giftCardInfo) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(
          "/giftcard/update",
          {
            method: "POST",
            body: JSON.stringify(giftCardInfo),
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

  const deleteGiftCard = (giftCardId) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(
          "/giftcard/delete",
          {
            method: "POST",
            body: JSON.stringify({ giftcard_id: giftCardId }),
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

    const getGiftCardPurchase = () =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/giftcard/purchased_giftcard", {
          method: "GET",
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  return {
    createGiftCard,
    listGiftCard,
    getGiftList,
    showGiftCard,
    getGiftCardOccasion,
    getGiftCardOccasionList,
    updateGiftCard,
    deleteGiftCard,
    getGiftCardPurchase
  };
}