export const ApiEndPoints = {
    LOGIN: "/users/login",
    USERS: "/users",
};

export const fetchUrl = (endpoint:string) => {
    return `/v1/api${endpoint}`
}