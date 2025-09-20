import useFetchApi from "./useFetchApi";
import { convertErrorMsgHandler } from "@/utils/convertErrorMsg";

export default () => {
  const getProduct = () =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/product/list`, {
          method: "GET",
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const getProductList = () =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/product/productList`, {
          method: "GET",
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const getProductById = (id) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(`/product/show`, {
          method: "POST",
          body: JSON.stringify({ product_id: id }),
        });
        resolve(response);
      } catch (error) {
        reject(error);
      }
    });

  const createProduct = (productInfo) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(
          `/product/create`,
          {
            method: "POST",
            body: JSON.stringify(productInfo),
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

  const updateProduct = (productInfo) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(
          `/product/update`,
          {
            method: "POST",
            body: JSON.stringify(productInfo),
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

  const deleteProduct = (product_id) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(
          `/product/delete`,
          {
            method: "POST",
            body: JSON.stringify({ 'product_id': product_id }),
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

  const AddProductQuantity = (productQuantity) =>
    new Promise(async (resolve, reject) => {
      try {
        const response = await useFetchApi(
          `/product_stock/create`,
          {
            method: "POST",
            body: JSON.stringify(productQuantity),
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
    getProduct,
    getProductList,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
    AddProductQuantity
  };
};