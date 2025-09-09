import { ServiceList } from "../../serviceList"
import { baseApi } from "../baseApi"

export const authApi = baseApi.injectEndpoints({
    endpoints: builder => ({
        Register: builder.mutation<any, any>({
            query: (data) => ({
                url: ServiceList.Register,
                body: data,
                method: 'POST'
            })
        }),
        Login: builder.mutation<any, any>({
            query: (data) => ({
                url: ServiceList.Login,
                body: data,
                method: 'POST'
            }),
            transformResponse: (response, meta, arg) => {
                console.log(response);
                return response
            }
        })
    })
})

export const {
    useRegisterMutation,
    useLoginMutation
} = authApi

