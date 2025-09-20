import useFetchApi from "./useFetchApi";

export default () => {
  const getRoleList = () =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/role/list`, {
          method: "GET",
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const getRoleNameList = () =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/role/nameList`, {
          method: "GET",
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const createRole = (newRole) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/role/create", {
          method: "POST",
          body: JSON.stringify(newRole),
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

  const getRoleById = (id) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/role/show/${id}`, {
          method: "POST",
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const updateRole = (newRole) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/role/update", {
          method: "POST",
          body: JSON.stringify(newRole),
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

  return { getRoleList, getRoleNameList, createRole, getRoleById, updateRole };
};