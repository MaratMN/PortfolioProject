import styled from "styled-components";


export const Footer = () => {
    return (
        <StyledFooter>
<Copyright>Created by Marat Nazmutdinov | All Rights Reserved!</Copyright>
        </StyledFooter>
    );
};


const StyledFooter = styled.footer`
    height: 10vh;
display: flex;
justify-content: center;
align-items: self-end;
    background-color:  #000;
`

const Copyright = styled.small`
    color: rgba(255, 255, 255, 0.5);
`