import styled from "styled-components";
import {Logo} from "../../components/logo/Logo.tsx";
// import {Button} from "../../components/button/Button.tsx";
import {Container} from "../../components/Container.tsx";
import {FlexWrapper} from "../../components/FlexWrapper.tsx";
import {HeaderMenu} from "./headerMenu/HeaderMenu.tsx";
import {MobileMenu} from "./mobileMenu/MobileMenu.tsx";
// import {theme} from "../../styles/Theme.tsx";


const menuItems = ["Home", "About", "Services"]

export const Header = () => {
    return (
        <StyledHeader>
            <Container>
                <FlexWrapper justify="space-between" align={"center"}>
                    <Logo/>
                    <HeaderMenu menuItems={menuItems}/>
                    <MobileMenu menuItems={menuItems}/>
                    {/*<Button title={"Contact Me"}/>*/}
                </FlexWrapper>
            </Container>
        </StyledHeader>
    );
};

const StyledHeader = styled.header`
    background-color: rgba(34, 42, 54, 0.95);
    padding: 10px;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 99999;
    
`