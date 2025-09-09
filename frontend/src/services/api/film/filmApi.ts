import { ServiceList } from "../../serviceList"
import { baseApi } from "../baseApi"

export const filmApi = baseApi.injectEndpoints({
    endpoints: builder => ({
        GetFilms: builder.query<any, any>({
            query: () => ({
                url: ServiceList.GetFilms,
                method: 'GET',

            })
        }),
        GetFilmById: builder.query<any, any>({
            query: (id) => ({
                url: ServiceList.GetFilmById + "/" + id,
                method: 'GET'
            }),
            providesTags: ['Movie']
        }),
        CreateFilm: builder.mutation<any, any>({
            query: () => ({
                url: ServiceList.CreateFilm,
                method: 'POST'
            })
        }),
        MarkAsWatched: builder.mutation<any, any>({
            query: (id) => ({
                url: ServiceList.MarkAsWatched + "/" + id,
                method: 'POST'
            }),
            invalidatesTags: ['Movie']
        }),
        AddFavorite: builder.mutation<any, any>({
            query: (id) => ({
                url: ServiceList.AddFavorite + "/" + id,
                method: 'POST'
            }),
            invalidatesTags: ['Movie']
        })
    })
})

export const {
    useGetFilmsQuery,
    useGetFilmByIdQuery,
    useCreateFilmMutation,
    useMarkAsWatchedMutation,
    useAddFavoriteMutation
} = filmApi

