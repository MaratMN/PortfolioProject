import './App.css'
import {Header} from "./layout/header/Header.tsx";
import {Main} from "./layout/sections/main/Main.tsx";
import {Skills} from "./layout/sections/skills/Skills.tsx";
import {Experience} from "./layout/sections/experience/Experience.tsx";
import {Testimony} from "./layout/sections/testimony/Testimony.tsx";
import {Footer} from "./layout/footer/Footer.tsx";
import {Connect} from "./layout/sections/connect/Connect.tsx";


function App() {
    return (
        <div className="App">
            <Header/>
            <Main/>
            <Skills/>
            <Experience/>
            <Testimony/>
            <Connect/>
            <Footer/>
        </div>
    )
}

export default App

