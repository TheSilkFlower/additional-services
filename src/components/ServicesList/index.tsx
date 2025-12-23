import React from "react"
import st from './index.module.scss'
import { ServiceElement } from "../ServiceElement"
import { services } from "../../mocks"

export const ServicesList: React.FC = () => {
    return (
        <ul className={ st.serviceList }>
            {services.map(s => {
                return (
                    <ServiceElement key={s.id} name={s.name} price={s.price} />
                )
            })}
        </ul>
    )
}