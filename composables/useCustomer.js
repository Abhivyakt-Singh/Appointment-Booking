import useFetchApi from "./useFetchApi";
import { convertErrorMsgHandler } from "@/utils/convertErrorMsg";

export default () => {
  const createCustomer = (customerInfo) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/customer/create", {
          method: "POST",
          body: customerInfo,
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

  const getCustomer = async () => {
    try {
      let res = await useFetchApi("/customer", {
        method: "GET",
      });
      return res;
    } catch (error) {
      console.log(error);
    }
  };

  const getCustomerList = async () => {
    try {
      let res = await useFetchApi("/customer/list", {
        method: "GET",
      });
      return res;
    } catch (error) {
      console.log(error);
    }
  };

  const getCustomerListForSidebar = async () => {
    try {
      let res = await useFetchApi("/customer/getList", {
        method: "GET",
      });
      return res;
    } catch (error) {
      console.log(error);
    }
  };

  const getCustomerById = async (id) => {
    try {
      let res = await useFetchApi(`/customer/${id}`, {
        method: "GET",
      });
      return res;
    } catch (error) {
      console.log(error);
    }
  };

  const getCustomerDataById = async (id) => {
    try {
      let res = await useFetchApi(`/customer/detail/${id}`, {
        method: "GET",
      });
      return res;
    } catch (error) {
      console.log(error);
    }
  };

  const updateCustomer = (customerInfo) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/customer/update", {
          method: "POST",
          body: customerInfo,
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

  const updateUserNotes = (customerInfo) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/customer/update-notes", {
          method: "POST",
          body: JSON.stringify(customerInfo),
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

  return { createCustomer, getCustomer, getCustomerDataById, getCustomerList, getCustomerListForSidebar, getCustomerById, updateCustomer, updateUserNotes };
};