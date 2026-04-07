'use client';

import { useRouter } from "next/navigation";
import { ReactNode, useEffect, useState } from "react";
import { me } from "../services/AuthClientService";
import { Loading } from "@/shared/ui/Loading";

export function RequireAuth( {children}: {children: ReactNode}){
    const router = useRouter();
    const [allowed, setAllowed] = useState(false);

    useEffect( ()=> {
        me()
            .then( () => setAllowed(true))
            .catch( () => router.replace('/login'));
    }, [router]);
    
    if(!allowed)  return <Loading />;

    return(
        <>
            {children}
        </>
    )
}