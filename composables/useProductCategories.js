import useFetchApi from "./useFetchApi";
import { convertErrorMsgHandler } from "@/utils/convertErrorMsg";

export default () => {
  const ProductCategory = () =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/product_catogory/list`, {
          method: "GET",
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const getProductCategoryById = (id) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/product_catogory/list`, {
          method: "POST",
          body: JSON.stringify({product_id: id}),
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const createProductCategory = (productCategory) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(
          `/product_catogory/create`,
          {
            method: "POST",
            body: JSON.stringify(productCategory),
          }
        );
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

    const updateProductCategory = (product_catogory_id, categoryInfo) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(
          `/product_catogory/update`,
          {
            method: "POST",
            body: JSON.stringify({ 'product_catogory_id': product_catogory_id,... categoryInfo}),
          }
        );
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

    const deleteProductCategory = (product_catogory_id) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(
          `/product_catogory/delete`,
          {
            method: "POST",
            body: JSON.stringify({'product_catogory_id': product_catogory_id}),
          }
        );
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

  return {
    ProductCategory,
    getProductCategoryById,
    createProductCategory,
    updateProductCategory,
    deleteProductCategory
  };
};