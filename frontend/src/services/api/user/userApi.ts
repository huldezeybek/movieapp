import { ServiceList } from "../../serviceList"
import { baseApi } from "../baseApi"

export const userApi = baseApi.injectEndpoints({
    endpoints: builder => ({
        GetProfile: builder.query<any, any>({
            query: () => ({
                url: ServiceList.GetProfile,
                method: 'GET'
            }),
            providesTags: ['Movie']
        })
    })
})

export const {
    useGetProfileQuery
} = userApi

