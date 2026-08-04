import axiosInstance from "../../api/axios";

export const getAdmissions = async () => {
  const response = await axiosInstance.get("/admissions");
  return response.data;
};

export const updateAdmissionStatus = async (
  id,
  status
) => {
  const response = await axiosInstance.put(
    `/admissions/${id}/status`,
    { status }
  );

  return response.data;
};