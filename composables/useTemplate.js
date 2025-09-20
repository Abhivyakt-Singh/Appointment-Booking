import useFetchApi from "./useFetchApi";

export default () => {
  const getTemplateSetting = () =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/template-settings/list`, {
          method: "GET",
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const updateSetting = (newRole) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/template-settings/update", {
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

  return { getTemplateSetting, updateSetting };
};