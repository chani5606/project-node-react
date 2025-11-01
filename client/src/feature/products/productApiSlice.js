import  apiSlice  from "../../app/apiSlice";

const productApiSlice = apiSlice.injectEndpoints({
    endpoints:(build)=>({
        getProduct:build.query({
            query:()=>({
                url:'/api/products/getAllProducts',
             
            })
        }),
        createProduct:build.mutation({
            query:(product)=>({
                url:'/api/products/createProduct',
                method:"POST",
                body:product
            })
        }),
        updateProduct:build.mutation({
            query:(product)=>({
                url:'/api/products/updateProduct',
                method:"PUT",
                body:product
            })
        }),
        deleteProduct:build.mutation({
            query:(id)=>({
                url:'/api/products/deleteProduct',
                method:"DELETE",
                body:id
            })
        }),
    }),
})

export const{ useGetProductQuery ,useCreateProductMutation,useUpdateProductMutation,useDeleteProductMutation} = productApiSlice