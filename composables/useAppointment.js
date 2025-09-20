import useFetchApi from "./useFetchApi";

export default function useAppointment() {
  const getAppointmentResources = (data) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/appointment/check-resource`, {
          method: "POST",
          body: JSON.stringify(data)
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const createAppointment = (data) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/appointment/create`, {
          method: "POST",
          body: JSON.stringify(data)
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const updateAppointment = (data) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/appointment/update`, {
          method: "POST",
          body: JSON.stringify(data)
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const getAppointmentDetails = (data) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(
          `/appointment/get_appointment_detail`,
          {
            method: "POST",
            body: JSON.stringify(data)
          }
        );
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const updateAppointmentStatus = (data) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/appointment/update-status`, {
          method: "POST",
          body: JSON.stringify(data)
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  return {
    getAppointmentResources,
    createAppointment,
    updateAppointment,
    getAppointmentDetails,
    updateAppointmentStatus
  };
}