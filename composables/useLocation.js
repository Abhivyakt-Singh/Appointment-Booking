import useFetchApi from "./useFetchApi";

export default function useLocation() {
  const getLocations = () =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/locations`, {
          method: "GET",
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const getGlobalLocations = () =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/locations/get`, {
          method: "GET",
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const createLocations = (locationInfo) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/locations/create`, {
          method: "POST",
          body: JSON.stringify(locationInfo),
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

  const getLocationById = (id) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/locations/${id}`, {
          method: "GET",
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const updateLocations = (locationInfo) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/locations/update`, {
          method: "POST",
          body: JSON.stringify(locationInfo),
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
    getLocations,
    getGlobalLocations,
    createLocations,
    getLocationById,
    updateLocations,
  };
}