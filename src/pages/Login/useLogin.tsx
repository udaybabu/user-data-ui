import { useMutation } from "@tanstack/react-query";
import { login } from "../../api/auth/AuthApis";
import { useNavigate } from "react-router-dom";

export type LoginPayload = {
    email: string;
    password: string;
}

export const useLogin = () => {
    const navigate = useNavigate();
    return useMutation({
        mutationFn:  (payload: LoginPayload) =>  login(payload),
        onSuccess: (data) => {
            if(data?.status === "success")
                navigate("/dashboard");
            console.log("Login successful:", data);
        }
    })
}