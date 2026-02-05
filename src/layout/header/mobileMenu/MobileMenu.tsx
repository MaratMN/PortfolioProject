import styled, {css} from "styled-components";
import {theme} from "../../../styles/Theme.tsx";
import {Button} from "../../../components/button/Button.tsx";
import {useState} from "react";


export const MobileMenu = (props: { menuItems: Array<string> }) => {
   const [menuIsOpen, setMenuIsOpen]= useState(false);
   const onBurgerBtnClick = () => {setMenuIsOpen(!menuIsOpen)};
    return (
        <StyledMobileMenu>
            <BurgerButton isOpen={menuIsOpen} onClick={onBurgerBtnClick}>
                <span></span>
            </BurgerButton>
            <MobileMenuPopup isOpen={menuIsOpen} onClick={()=>{setMenuIsOpen(false)}}>
                <ul>
                    {props.menuItems.map((item, index) => {
                        return <ListItem key={index}>
                            <Link href="">{item}</Link>
                        </ListItem>
                    })}
                </ul>
                <Button title={"Contact Me"}/>
            </MobileMenuPopup>
        </StyledMobileMenu>
    );
};

const StyledMobileMenu = styled.nav`
   display: none;
    @media ${theme.media.tablet} {
        display: block;
    }
`
const MobileMenuPopup = styled.div<{ isOpen: boolean }>`
    position: fixed;
    background-color: #2D3540;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 99999;
    display: none;

    ${props => props.isOpen && css<{ isOpen: boolean }>`
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
    `

    }
    ul {
        display: flex;
        gap: 30px;
        justify-content: center;
        align-items: center;
        flex-direction: column;
    }
    
    button{
        margin-top: 180px;
    }
`

const BurgerButton = styled.button<{ isOpen: boolean }>`
    position: fixed;
    top: -100px;
    right: -100px;
    width: 200px;
    height: 200px;
    z-index: 99999999;

    span {
        display: block;
        width: 34px;
        height: 4px;
        background-color: ${theme.colors.font};
        position: absolute;
        left: 40px;
        bottom: 50px;

        ${props => props.isOpen && css<{ isOpen: boolean }>`
            background-color: rgba(255, 255, 255, 0);
        `}
        &::before {
            content: "";
            display: block;
            width: 34px;
            height: 4px;
            background-color: ${theme.colors.font};
            position: absolute;
            transform: translateY(-6px);
            ${props => props.isOpen && css<{ isOpen: boolean }>`
                transform: rotate(-45deg) translateY(0);
                
            `}

        }

        &::after {
            content: "";
            display: block;
            width: 34px;
            height: 4px;
            background-color: ${theme.colors.font};
            position: absolute;
            transform: translateY(6px);

            ${props => props.isOpen && css<{ isOpen: boolean }>`
                transform: rotate(45deg) translateY(0);
            `}
        }


`

const ListItem = styled.li`
    transition: transform 0.3s ease-in-out;

    &:hover {
        cursor: pointer;
        transform: translateY(5px);
    }
`
const Link = styled.a`
    font-family: "Poppins", sans-serif;
    font-weight: 500;
    font-size: 20px;
    color: #fff;
`