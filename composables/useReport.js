import useFetchApi from "./useFetchApi";

export default () => {
  const salesByStaff = (endpoint, data) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/report/${endpoint}`, {
          method: "POST",
          body: JSON.stringify(data),
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });
  return { salesByStaff };
};