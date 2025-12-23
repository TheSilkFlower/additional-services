import React from "react"
import st from './index.module.scss'
import { TotalElement } from "../TotalElement"
import { useAppSelector } from "../../hooks/state"

export const TotalList: React.FC = () => {

    const totalServicesList = useAppSelector(state => state.service.totalList);

    return (
        <ul className={ st.totalList }>
            {totalServicesList.map((s, id) => {
                return (
                    <TotalElement key={id + 1} name={s.name}/>
                )
            })}
        </ul>
    )
}