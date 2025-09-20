import useFetchApi from "./useFetchApi";

export default () => {
  const createGallery = async (galleryInfo) => {
    try {
      let res = await useFetchApi("/gallery/create", {
        method: "POST",
        body: galleryInfo,
      });
      return res;
    } catch (error) {
      console.log(error);
    }
  };
  const updateGallery = async (galleryInfo) => {
    try {
      let res = await useFetchApi("/gallery/update", {
        method: "POST",
        body: galleryInfo,
      });
      return res;
    } catch (error) {
      console.log(error);
    }
  };
  const getGallery = async () => {
    try {
      let res = await useFetchApi("/gallery/list", {
        method: "GET",
      });
      return res;
    } catch (error) {
      console.log(error);
    }
  };
  const getGalleryById = async (id) => {
    try {
      let res = await useFetchApi("/gallery/show", {
        method: "POST",
        body: JSON.stringify(id),
      });
      return res;
    } catch (error) {
      console.log(error);
    }
  };
  const deleteGalleryById = async (id) => {
    try {
      let res = await useFetchApi("/gallery/delete", {
        method: "POST",
        body: JSON.stringify(id),
      });
      return res;
    } catch (error) {
      console.log(error);
    }
  };
  return { createGallery, getGallery, updateGallery, getGalleryById, deleteGalleryById };
};