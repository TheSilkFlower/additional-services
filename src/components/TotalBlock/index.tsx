import React from "react"
import st from './index.module.scss'
import { TotalList } from "../TotalList"
import { useAppSelector } from "../../hooks/state"

export const TotalBlock: React.FC = () => {
    const totalSum = useAppSelector(state => state.service.total);
    return (
        <div className={ st.totalBlock }>
            <TotalList />
            <div className={ st.totalSum }>
                <span>Итого: </span>{totalSum}
            </div>
            <button className={ st.orderBtn }>Оформить заказ</button>
        </div>
    )
}