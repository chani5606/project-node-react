import  apiSlice  from "../../app/apiSlice";

const basketApiSlice = apiSlice.injectEndpoints({
    endpoints:(build)=>({
        getBasketById:build.query({
            query:()=>({
                url:'/api/basket/getBasketById',
            })
        }),
        createBasket:build.mutation({
            query:(basket)=>({
                url:'/api/basket/createBasket',
                method:"POST",
                body:basket
            })
        }),
        deleteBasket:build.mutation({
            query:(basket)=>({
                url:'/api/basket/deleteBasket',
                method:"DELETE",
                body:basket
            })
        }),
    
    }),
})

export const{useGetBasketByIdQuery,useCreateBasketMutation,useDeleteBasketMutation} = basketApiSlice