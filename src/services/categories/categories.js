import client from "../../api/client";
const CategoriesServices = {
    // This function is used to get all categories
    // method : GET
    // endpoint : /categories
    // body : none
    // response : {
    //     categories: [
    //         {
    //             id: 1,
    //             name: "Category 1"
    //             slug: "category-1"
    //             image: "https://via.placeholder.com/150"
    //         }
    //     ]
    // }
    async getCategories() {
        const response = await client.get("/categories");
        return response.data;
    }
}

export default CategoriesServices;
