import { useUser } from "@clerk/nextjs";
import { useMutation } from "@tanstack/react-query"
import { useRouter } from "next/router";
import { useEffect } from "react";

type ApiResponse = {
    message: String,
    error?: String
};

async function createProfileRequest() {
    const response =await fetch('/api/create-profile', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
    });

    const data = await response.json();
    return data as ApiResponse;
}

export function CreateProfile() {

    const { isLoaded, isSignedIn } = useUser();
    const router = useRouter();
    const { mutate, isPending } = useMutation<ApiResponse, Error>({
        mutationFn: createProfileRequest,
        onSuccess: (data) => {
            router.push('/subscribe');
        },
        onError: (error) => {
            console.log(error);
        }
    });

    useEffect(() => {
        if (isLoaded && isSignedIn && !isPending) {
            mutate();
        }
    }, [isLoaded, isSignedIn]);

    return <div>Processing sign in...</div>
}