import apiClient from "./apiClient";

const getCompanyOverview = async () => {
  const response = await apiClient.get("/analytics/company/overview");

  return response.data;
};

export { getCompanyOverview };
