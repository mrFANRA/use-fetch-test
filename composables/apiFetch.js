export const apiFetch = (request, query = {}) => {
    return useFetch(request,{
        query,
        getCachedData: (key) => {
            console.log("CacheKey: ", key);
            return useNuxtApp().payload.data[key]
        },
    });
};