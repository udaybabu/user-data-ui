import axiosInstance from "./axiosInstance";
import axios from "axios";
import { ApiEndPoints, fetchUrl } from "../constants/endpoints";

export const fetchUsers = async ({ pageParam = 0 }: { pageParam?: number }) => {
  const res = await axios.get(
    `${fetchUrl(ApiEndPoints.USERS)}?page=${pageParam}&size=30`
  );

  return res.data;
};