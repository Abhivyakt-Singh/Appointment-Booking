import useFetchApi from "./useFetchApi";

export default () => {
  const getFeedBack = () =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/feedback`, {
          method: "GET",
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const getFeedbackById = (id) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/feedback/show/${id}`, {
          method: "GET",
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  return { getFeedBack, getFeedbackById };
};