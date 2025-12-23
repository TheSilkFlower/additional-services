import React from "react"
import st from './index.module.scss'
import { useAppDispatch } from "../../hooks/state"
import { addService } from "../../slices/service"

export type ServiceElement = {
    name: string,
    price: number
}

export const ServiceElement: React.FC<ServiceElement> = ({ name, price }) => {
    const dispatch = useAppDispatch();
    return (
        <li className={ st.service }>
            <div className={ st.serviceInfo }>
                <span className={ st.servicePrice }>{name}: </span>
                <span className={ st.serviceName }>{price}</span>
            </div>
            <button className={ st.addServiceBtn } onClick={() => dispatch(addService({ name, price }))}>Добавить</button>
        </li>
    )
}