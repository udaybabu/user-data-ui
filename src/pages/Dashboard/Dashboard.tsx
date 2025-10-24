import React, { useEffect } from "react";
import axiosInstance from "../../api/axiosInstance";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import UserTable from "../../components/UserTable";

const Dashboard: React.FC = () => {
    const queryClient = new QueryClient();

    useEffect(() => {
      // getApiData();
    },[])

    const getApiData = async () => {
         const response = await axiosInstance.get("/users");
            console.log("Dashboard API Data:", response.data);
    }

  return (<QueryClientProvider client={queryClient}>
    <UserTable />
  </QueryClientProvider>);
};

export default Dashboard;