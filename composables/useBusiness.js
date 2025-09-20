import useFetchApi from "./useFetchApi";

export default function useBusinessWorkingHour() {
  const getBusiness = () =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/business`, {
          method: "GET",
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const getBusinessWorkingHour = () =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/business_working_hour`, {
          method: "GET",
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const updateBusiness = (businessInfo) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/business/update`, {
          method: "POST",
          body: businessInfo,
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  return {
    getBusiness,
    updateBusiness,
    getBusinessWorkingHour,
  };
}
