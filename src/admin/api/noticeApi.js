import axiosInstance from "../../api/axios";

export const getNotices = async () => {
  const response = await axiosInstance.get("/notices");
  return response.data;
};

export const createNotice = async (noticeData) => {
  const response = await axiosInstance.post(
    "/notices",
    noticeData
  );

  return response.data;
};

export const updateNotice = async (
  id,
  noticeData
) => {
  const response = await axiosInstance.put(
    `/notices/${id}`,
    noticeData
  );

  return response.data;
};

export const deleteNotice = async (id) => {
  const response = await axiosInstance.delete(
    `/notices/${id}`
  );

  return response.data;
};