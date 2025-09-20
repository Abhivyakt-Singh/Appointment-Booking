import useFetchApi from "./useFetchApi";

export default () => {
  const createRewardPoint = (rewardPointInfo) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi("/rewardpoint/create", {
          method: "POST",
          body: JSON.stringify(rewardPointInfo),
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });
  return { createRewardPoint };
};
