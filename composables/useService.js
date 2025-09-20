import useFetchApi from "./useFetchApi";
import { convertErrorMsgHandler } from "@/utils/convertErrorMsg";

export default () => {
  const getService = () =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/service`, {
          method: "GET",
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const getStaffServices = (id) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/service/serviceByStaff/${id}`, {
          method: "GET",
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const getServiceCategoryWithServices = () =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(
          `/service/category_with_services`,
          {
            method: "GET",
          }
        );
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const getServiceCategoryWithServicesByLocationId = (id) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(
          `/service/category_with_services/${id}`,
          {
            method: "GET",
          }
        );
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const getServiceById = (id) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/service/${id}`, {
          method: "GET",
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const getServiceByPricingOptionId = (id) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/service/service-pricing/${id}`, {
          method: "GET",
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const createService = (servicesInfo) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(
          `/service/create`,
          {
            method: "POST",
            body: JSON.stringify(servicesInfo),
          }
        );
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

  const updateService = (servicesInfo) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(
          `/service/update`,
          {
            method: "POST",
            body: JSON.stringify(servicesInfo),
          }
        );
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

  const updateServiceDeposite = (servicesInfo) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(
          `/service/update-deposite`,
          {
            method: "POST",
            body: JSON.stringify(servicesInfo),
          }
        );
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

  const getAdvancePricingOption = (data) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(
          `/service/advance-service-pricing`,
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
    getService,
    getServiceById,
    getServiceCategoryWithServices,
    getServiceCategoryWithServicesByLocationId,
    createService,
    updateService,
    updateServiceDeposite,
    getStaffServices,
    getServiceByPricingOptionId,
    getAdvancePricingOption
  };
};