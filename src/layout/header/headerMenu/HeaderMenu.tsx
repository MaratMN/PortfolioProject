import styled from "styled-components";
import {theme} from "../../../styles/Theme.tsx";
import {Button} from "../../../components/button/Button.tsx";

export const HeaderMenu = (props: { menuItems: Array<string> }) => {
    return (<StyledWrapper>
        <StyledHeaderMenu>
            <ul>
                {props.menuItems.map((item, index) => {
                    return <ListItem key={index}>
                        <Link href="">{item}</Link>
                    </ListItem>
                })}
            </ul>
        </StyledHeaderMenu>
    <Button title={"Contact Me"}/>
        </StyledWrapper>
    );
};

const StyledHeaderMenu = styled.nav`
    ul {
        display: flex;
        gap: 30px;
        justify-content: center;
    }
    
    @media ${theme.media.tablet} {
        display: none;
    }
`
const StyledWrapper = styled.div`
    display: flex;
    gap: 280px;
    align-items: center;
    @media ${theme.media.tablet} {
        display: none;
    }
    
`
const ListItem = styled.li`
transition: transform 0.3s ease-in-out;
&:hover{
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