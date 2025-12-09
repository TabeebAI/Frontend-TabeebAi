// import axios from "axios";

// const baseApi = axios.create({
//   baseURL: process.env.API_BASE_URL || "https://api.example.com",
//   withCredentials: true
// });

// baseApi.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     const message = error?.response?.data?.message || "Unexpected error";
//     // هنا تربط توستر مشترك لاحقا من packages/ui أو أي lib
//     console.error(message);
//     return Promise.reject(error);
//   }
// );

// export { baseApi };
