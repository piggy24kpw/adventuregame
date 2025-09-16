import axios from "@/api"

export const login = async (body: LoginRequest) => {
    return axios.post("auth/login", {...body})
}