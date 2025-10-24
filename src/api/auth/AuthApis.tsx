import axiosInstance from "../axiosInstance";
import { LoginPayload } from "../../pages/Login/useLogin";
import { ApiEndPoints, fetchUrl } from "../../constants/endpoints";
import axios from "axios";
export const login = async (payload: LoginPayload) => {
  const response = await axios.post(fetchUrl(ApiEndPoints.LOGIN), payload);
  return response.data;
};