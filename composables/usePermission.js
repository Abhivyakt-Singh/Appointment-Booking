import useFetchApi from "./useFetchApi";

export default () => {
  const getPermissionList = () =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/module/list`, {
          method: "GET",
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  return { getPermissionList };
};
