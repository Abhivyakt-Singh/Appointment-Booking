import useFetchApi from "./useFetchApi";

export default () => {
  const createDiscount = async (discountInfo) => {
    try {
      let res = await useFetchApi("/discount/create", {
        method: "POST",
        body: JSON.stringify(discountInfo),
      });
      return res;
    } catch (error) {
      console.log(error);
    }
  };
  const updateDiscount = async (discountInfo) => {
    try {
      let res = await useFetchApi("/discount/update", {
        method: "POST",
        body: JSON.stringify(discountInfo),
      });
      return res;
    } catch (error) {
      console.log(error);
    }
  };
  const getDiscount = async () => {
    try {
      let res = await useFetchApi("/discount/list", {
        method: "GET",
      });
      return res;
    } catch (error) {
      console.log(error);
    }
  };
  const getDiscountById = async (id) => {
    try {
      let res = await useFetchApi("/discount/show", {
        method: "POST",
        body: JSON.stringify(id),
      });
      return res;
    } catch (error) {
      console.log(error);
    }
  };
  const deleteDiscountById = async (id) => {
    try {
      let res = await useFetchApi("/discount/delete", {
        method: "POST",
        body: JSON.stringify(id),
      });
      return res;
    } catch (error) {
      console.log(error);
    }
  };
  return { createDiscount, getDiscount, updateDiscount, getDiscountById, deleteDiscountById };
};