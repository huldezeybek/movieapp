import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
// import { RootState } from '../../store/store';


const baseQuery = fetchBaseQuery({
    baseUrl: 'http://localhost:3000/api',
    credentials: 'include',
    prepareHeaders: (headers) => {
        const token = localStorage.getItem('token');

        headers.set('Content-Type', 'application/json');

        if (token) {
            headers.set('Authorization', `${token}`);
        }

        return headers;
    }
});


export const baseApi = createApi({
    reducerPath: 'baseApi',
    baseQuery: baseQuery,
    tagTypes: ['Movie', 'User'],
    endpoints: () => ({})
});