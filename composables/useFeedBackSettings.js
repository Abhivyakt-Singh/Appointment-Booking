import useFetchApi from "./useFetchApi";

export default () => {
  const getFeedBackSettings = () =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/review-settings`, {
          method: "GET",
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const updateFeedbackSettings = (settings) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(
          "/review-settings/update",
          {
            method: "POST",
            body: JSON.stringify(settings),
          }
        );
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

  const createQuestion = (questionInfo) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/review-settings/add-question", {
          method: "POST",
          body: questionInfo,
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

  const updateQuestion = (question) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(
          "/review-settings/update-question",
          {
            method: "POST",
            body: JSON.stringify(question),
          }
        );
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

  const deleteQuestion = (question) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(
          "/review-settings/delete-question",
          {
            method: "POST",
            body: JSON.stringify(question),
          }
        );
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

  const createSocial = (socilInfo) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/review-settings/add-social", {
          method: "POST",
          body: socilInfo,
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

  const updateSocial = (socials) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(
          "/review-settings/update-social",
          {
            method: "POST",
            body: JSON.stringify(socials),
          }
        );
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

  const deleteSocial = (social) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(
          "/review-settings/delete-social",
          {
            method: "POST",
            body: JSON.stringify(social),
          }
        );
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
    getFeedBackSettings,
    updateFeedbackSettings,
    createQuestion,
    updateQuestion,
    deleteQuestion,
    createSocial,
    updateSocial,
    deleteSocial
  };
};