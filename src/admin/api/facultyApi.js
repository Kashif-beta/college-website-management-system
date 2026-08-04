import axiosInstance from "../../api/axios";

export const getFaculty = async () => {
  const response = await axiosInstance.get("/faculty");
  return response.data;
};

export const createFaculty = async (facultyData) => {
  const response = await axiosInstance.post(
    "/faculty",
    facultyData
  );

  return response.data;
};

export const updateFaculty = async (
  id,
  facultyData
) => {
  const response = await axiosInstance.put(
    `/faculty/${id}`,
    facultyData
  );

  return response.data;
};

export const deleteFaculty = async (id) => {
  const response = await axiosInstance.delete(
    `/faculty/${id}`
  );

  return response.data;
};