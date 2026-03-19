import axios from "axios";

const BASE_URL = 'http://localhost:8080';

export const publicApi = axios.create({
    baseURL : BASE_URL,
    headers : {'Content-Type' : 'application/json'},
});

//private api - for protect endpoints
const api = axios.create({
    baseURL: BASE_URL,
    headers: {'Content-Type' : 'application/json'},
});


//request interceptor
//access token is stored in module level variable not local storage

api.interceptors.request.use(
    (config)=>{
        const token = getAccessToken();
        if(token){
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);


//response interceptor
let isRefreshing = false;
let failedQueue = []; //queue for failed request request waiting for new token

const processQueue = (error,token=null) =>{
    failedQueue.forEach(({resolve, reject}) => {
        if(error)
            reject(error);
        else
            resolve(token);
    });
    failedQueue = [];
};

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        //If 401 and we haven't already retried this request
        if(error.response?.status === 401 && !originalRequest._retry){
            if(isRefreshing){
                
                //another refresh is in progress - queue this request
                return new Promise((resolve, reject)=> {
                    failedQueue.push({resolve,reject});
                }).then((token)=> {
                    originalRequest.headers['Authorization'] = `Bearer ${token}`;
                    return api(originalRequest);
                });
            }

            originalRequest._retry = true;
            isRefreshing = true;

            const refreshToken = localStorage.getItem('refreshToken');

            if(!refreshToken){
                //No refresh token -> force logout
                clearAuth();
                window.location.href = '/login';
                return Promise.reject(error);
            }

            try{
                //call refresh endpoint
                const response = await publicApi.post('/api/auth/refresh',{refreshToken});
                const {accessToken, refreshToken : newRefreshToken} = response.data;

                //save new tokens
                setAccessToken(accessToken);
                localStorage.setItem('refreshToken', newRefreshToken);

                processQueue(null, accessToken);

                // Retry the original failed request with new token
                originalRequest.headers['Authorization'] = `Bearer ${accessToken}`;
                return api(originalRequest);
            }catch (refreshError){
                processQueue(refreshError,null);
                clearAuth();
                window.location.href='/login';
                return Promise.reject(refreshError);
            }finally{
                isRefreshing = false;
            }
        }

        return Promise.reject(error);
    }
);

let _accessToken = null;
export const setAccessToken = (token) => {_accessToken = token;};
export const getAccessToken = () => _accessToken;
export const clearAuth = () =>{
    _accessToken = null;
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
};

export default api;



