import React from "react"
import { ServicesList } from "../ServicesList"
import { TotalBlock } from "../TotalBlock"

export const ServicesBlock: React.FC = () => {
    return (
        <>
            <ServicesList />
            <TotalBlock />  
        </>
    )
}