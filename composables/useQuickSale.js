import useFetchApi from "./useFetchApi";
import { convertErrorMsgHandler } from "@/utils/convertErrorMsg";

export default function useQuickSale() {
  const createSale = (data) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/sales/create", {
          method: "POST",
          body: JSON.stringify(data)
        });
        resolve(
          response.status
            ? response
            : {
              ...response,
              errors: convertErrorMsgHandler(response.errors)
            }
        );
      } catch (error) {
        reject(error);
      }
    });

  const getAppointments = (data) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(
          "/appointment/CheckoutAppointmentList",
          {
            method: "POST",
            body: JSON.stringify(data)
          }
        );
        resolve(
          response.status
            ? response
            : {
              ...response,
              errors: convertErrorMsgHandler(response.errors)
            }
        );
      } catch (error) {
        reject(error);
      }
    });

  const getQuickSaleList = (data) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/sales/list", {
          method: "POST",
          body: JSON.stringify(data)
        });
        resolve(
          response.status
            ? response
            : {
              ...response,
              errors: convertErrorMsgHandler(response.errors)
            }
        );
      } catch (error) {
        reject(error);
      }
    });

  const getPaymentMethodList = (data) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/modes/list", {
          method: "GET"
        });
        resolve(
          response.status
            ? response
            : {
              ...response,
              errors: convertErrorMsgHandler(response.errors)
            }
        );
      } catch (error) {
        reject(error);
      }
    });

  const getQuickSaleDetails = (data) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/sales/show", {
          method: "POST",
          body: JSON.stringify(data)
        });
        resolve(
          response.status
            ? response
            : {
              ...response,
              errors: convertErrorMsgHandler(response.errors)
            }
        );
      } catch (error) {
        reject(error);
      }
    });

  const checkMembershipPackage = (data) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/sales/check_package_membership_service", {
          method: "POST",
          body: JSON.stringify(data),
        });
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

  const checkGiftCard = (data) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/sales/check_giftcard", {
          method: "POST",
          body: JSON.stringify(data),
        });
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
    createSale,
    getAppointments,
    getQuickSaleList,
    getQuickSaleDetails,
    getPaymentMethodList,
    checkMembershipPackage,
    checkGiftCard
  };
}