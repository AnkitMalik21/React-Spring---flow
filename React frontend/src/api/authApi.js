import {publicApi} from "./axiosInstance";
import api from "./axiosInstance";

//register a new user
export const registerApi = (data) =>
    publicApi.post("/api/auth/register",data).then((r)=>r.data);

export const loginApi = (data) =>
    publicApi.post("/api/auth/login", data).then((r)=>r.data);

export const logoutApi = () =>
    publicApi.post("/api/auth/logout").then((r) => r.data);

export const getUserDashBoard = () =>
    api.get("/api/user/dashboard").then((r) => r.data);

export const getAdminDashboard = () =>
    api.get('/api/admin/dashboard').then((r) => r.data);

export const getAllUsers = () =>
    api.get('/api/admin/users').then((r)=>r.data);

export const getAdminStats = () =>
    api.get('/api/admin/stats').then((r)=>r.data);