import useFetchApi from "./useFetchApi";
import { convertErrorMsgHandler } from "@/utils/convertErrorMsg";

export default function () {
  const createMembership = (membershipInfo) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/membership/create", {
          method: "POST",
          body: JSON.stringify(membershipInfo),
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

  const getMembershipList = () =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/membership/list`, {
          method: "GET",
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const getMembershipListOptimized = () =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/membership/getList`, {
          method: "GET",
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const updateMembership = (membershipInfo) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/membership/update", {
          method: "POST",
          body: JSON.stringify(membershipInfo),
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

  const deleteMembership = (id) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/membership/delete", {
          method: "POST",
          body: JSON.stringify({ membership_id: id }),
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

  const getPurchaseMembership = () =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/membership/get_purchased_membership`, {
          method: "GET",
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  return { createMembership, getMembershipList, getMembershipListOptimized, updateMembership, deleteMembership, getPurchaseMembership };
}