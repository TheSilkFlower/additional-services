import React from "react"
import st from './index.module.scss'

export type TotalElement = {
    name: string
}

export const TotalElement: React.FC<TotalElement> = ({ name }) => {
    return (
        <li className={ st.service }>{name}</li>
    )
}