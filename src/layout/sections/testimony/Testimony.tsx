import photo from "../../../assets/images/TestimonyImg.webp";
import styled from "styled-components";
import {TestimonyRightText} from "./TestimonyRightText.tsx";
import {Container} from "../../../components/Container.tsx";
import {FlexWrapper} from "../../../components/FlexWrapper.tsx";
import {TestimonyTextWrapper} from "./TestimonyTextWrapper.tsx";

export const Testimony = () => {
    return (
        <StyledTestimony>
            <Container>
                <FlexWrapper>
                    <StyledPhotoWrapper>
                        <Photo src={photo}/>
                        <TestimonyTextWrapper/>
                    </StyledPhotoWrapper>
                    <StyledWrapper>
                        <TestimonyRightText title={"Satisfaction Clients"} secondTitle={"100 %"}/>
                        <TestimonyRightText title={"Clients On Worldwide"} secondTitle={"+ 80"}/>
                        <TestimonyRightText title={"Projects Done"} lastChild={true} secondTitle={"743"}/>
                    </StyledWrapper>
                </FlexWrapper>
            </Container>
        </StyledTestimony>
    );
};

const Photo = styled.img`
    max-width: 389px;
    max-height: 391px;
    object-fit: cover;`

const StyledWrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: 30px;
    margin-left: 109px;

`

const StyledPhotoWrapper = styled.div`
    display: flex;
    
`
const StyledTestimony = styled.section`
    //display: flex;
    padding: 100px 0;
    background-color: rgba(34, 42, 54, 0.95);

    //min-height: 60vh;
`
// const TestimonyStyledText = styled.span`
//     font-weight: 700;
//     font-size: 50px;
//     line-height: 1.2;
//     color: #676cdb;
// `

