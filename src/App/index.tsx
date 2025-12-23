import React from "react"
import st from './index.module.scss'
import { ServicesBlock } from "../components/ServicesBlock"

const App: React.FC = () => {
    return (
        <main>
            <section className={ st.mainPage }>
                <ServicesBlock />
            </section>
        </main>
    )
}

export default App