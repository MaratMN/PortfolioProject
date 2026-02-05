import styled from "styled-components";
import {Card} from "./Card.tsx";


export const RightSideWrapper = () => {
    return (
        <StyledRightSideWrapper>
            <StyledTitle>Developer and Designer, specialized in
                UI/UX and Web Developer</StyledTitle>
            <StyledCardsWrapper>
                <Card whiteColor={true} iconId={"computer"} title={"Front End Developer"}/>
                <Card  iconId={"paint"} title={"UI/UX Designer"}/>
                <Card  iconId={"thunder"} title={"Branding Designer"}/>
            </StyledCardsWrapper>
        </StyledRightSideWrapper>

    );
};

const StyledRightSideWrapper = styled.div`
    //@media screen and (max-width: 380px) {
    //   display: flex;
    //    flex-direction: column;
    //}
`
const StyledTitle = styled.h2`
    font-family: 'Poppins', sans-serif;
    font-weight: 700;
    font-size: 40px;
    line-height: 1.8;
    text-align: center;
    @media screen and (max-width: 380px) {
       font-size: 24px;
    }
`
const StyledCardsWrapper = styled.div`
    display: grid;
    grid-auto-rows: 295px;
    grid-template-columns: repeat(3,1fr);
    gap: 15px;
    @media screen and (max-width: 400px) {
        grid-auto-rows: auto;
        grid-template-columns: none;
        
        grid-auto-columns: 295px;
        grid-template-rows: repeat(3,1fr);
        gap: 25px;
        
    }
`
