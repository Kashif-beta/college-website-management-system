import axiosInstance from "../../api/axios";

export const getGallery = async () => {
  const response = await axiosInstance.get("/gallery");
  return response.data;
};

export const createGalleryImage = async (imageData) => {
  const response = await axiosInstance.post(
    "/gallery",
    imageData
  );

  return response.data;
};

export const deleteGalleryImage = async (id) => {
  const response = await axiosInstance.delete(
    `/gallery/${id}`
  );

  return response.data;
};