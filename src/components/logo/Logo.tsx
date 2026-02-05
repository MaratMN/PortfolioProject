import {Icon} from "../icon/Icon.tsx";
import styled from "styled-components";


export const Logo = () => {
    return (
        <StyledLink href="/">
            <Icon iconId={"logo"}/>
            MaratMN
        </StyledLink>
    );
};

const StyledLink = styled.a`
    display: flex;
    align-items: center;
    font-family: "Poppins", sans-serif;
    font-weight: 700;
    font-size: 20px;
    color: #fff;
`

