import useFetchApi from "./useFetchApi";

export default () => {
  const createStaff = (staffInfo) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/staff/create", {
          method: "POST",
          body: JSON.stringify(staffInfo),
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

  const getStaff = async () =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/staff`, {
          method: "GET",
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const getLocationStaffs = async (data) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/staff/getStaffListByLocation`, {
          method: "POST",
          body: JSON.stringify(data)
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const getStaffById = (id) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/staff/${id}`, {
          method: "GET",
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const updateStaff = async (staffInfo) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/staff/update", {
          method: "POST",
          body: JSON.stringify(staffInfo),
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

  const updatedAssignedService = async (assignedServices) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/staff/updatedAssignedService", {
          method: "POST",
          body: JSON.stringify(assignedServices),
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

  const getStaffByLocationId = async (data) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/staff/byLocation`, {
          method: "POST",
          body: JSON.stringify(data),
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const getStaffListByLocation = async (data) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/staff/list`, {
          method: "POST",
          body: JSON.stringify(data),
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });


  const getStaffByLocationIdAndAvailability = async (data) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/staff/getStaffListByAvailability`, {
          method: "POST",
          body: JSON.stringify(data),
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const getAvailability = async (data) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/staff/getStaffIsAvailable`, {
          method: "POST",
          body: JSON.stringify(data),
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const inviteStaff = (id) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/staff/invite/${id}`, {
          method: "GET",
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

  return { getStaff, getStaffById, createStaff, updateStaff, updatedAssignedService, getStaffByLocationIdAndAvailability, getStaffByLocationId, getStaffListByLocation, getLocationStaffs, inviteStaff, getAvailability };
};