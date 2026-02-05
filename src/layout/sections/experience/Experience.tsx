import styled from "styled-components";
// import {FlexWrapper} from "../../../components/FlexWrapper.tsx";

import {RightSideWrapper} from "./RightSideWrapper.tsx";
import {Container} from "../../../components/Container.tsx";


export const Experience = () => {
    return (
        <StyledExperience>
            <Container>
                <FullWrapper>
                    <LeftWrapper>
                        <Years>4 +</Years>
                        <StyledDescription>Years Experience Working</StyledDescription>
                    </LeftWrapper>
                    <RightSideWrapper/>
                </FullWrapper>
            </Container>
        </StyledExperience>
    );
};

const StyledExperience = styled.section`
    //min-height: 100vh;
    padding: 100px 0;
    background-color: #222a36;
    @media screen and (max-width: 400px) {
        max-width: 375px;

    }
`
const FullWrapper = styled.div`
display: flex;
gap: 96px;
    @media screen and (max-width: 400px) {
        flex-direction: column;
        
    }
    
`

const LeftWrapper = styled.div`
display: flex;
    flex-direction: column;
    gap: 20px;
    max-width: 210px;
    @media screen and (max-width: 400px) {
       flex-direction: row;
        gap: 50px;
    }
    
`



const StyledDescription = styled.h3`
    font-weight: 700;
    font-size: 40px;
    line-height: 1.8;
    @media screen and (max-width: 400px) {
        font-size: 26px;
    }
    
`
const Years = styled.span`
    font-weight: 700;
    font-size: 100px;
    line-height: 1.2;
    color: #676cdb;

    @media screen and (max-width: 400px) {
       min-width: 135px;
    }
   
`
