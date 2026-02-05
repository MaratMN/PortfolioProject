import styled from "styled-components";
import photo from "../../../assets/images/photo.webp";
import {FlexWrapper} from "../../../components/FlexWrapper.tsx";
import {Button} from "../../../components/button/Button.tsx";
import {Icon} from "../../../components/icon/Icon.tsx";
import {Container} from "../../../components/Container.tsx";


export const Main = () => {
    return (
        <StyledMain>

            <Container>

                {/*<FlexWrapper align={"center"} justify={"space-between"} gap={"40px"}>*/}
                <TextWrapper>
                    <MainName>Hello! My name is Marat Nazmutdinov.</MainName>
                    <MainParagraph>I'am a student of IT incubator. I have been studying frontend development about 5
                        months.</MainParagraph>
                    <FlexWrapper align={"center"} gap={"50px"}>
                        <Button title={"email me"} withIcon={true} iconId={"email"} width={"20px"} height={"20px"}
                                viewBox={"0 0 20px 20px"}/>
                        <MainLink>
                            <Icon iconId={"arrowDown"} width={"20px"} height={"20px"} viewBox={"0 0 20px 20px"}/>
                            <MainLinkText>Download CV</MainLinkText>
                        </MainLink>
                    </FlexWrapper>
                </TextWrapper>
                {/*<Photo src={photo} alt=""/>*/}
                {/*</FlexWrapper>*/}

            </Container>

        </StyledMain>
    );
};


// const MainTitle = styled.h1``

const MainName = styled.h2`

    max-width: 735px;
    font-weight: 700;
    font-size: 90px;
    line-height: 1.2;
    @media screen and (max-width: 380px) {
        font-size: 50px;
    }

`

const MainParagraph = styled.p`
    font-family: "Poppins", sans-serif;
    font-weight: 400;
    font-size: 20px;
    line-height: 1.8;
    color: rgba(255, 255, 255, 0.5);
    max-width: 404px;
    margin-bottom: 30px;
    @media screen and (max-width: 380px) {
        font-size: 16px;
    }

`

const StyledMain = styled.section`
    //min-height: fit-content;

    height: 100vh;
    background-image: url(${photo});
    background-size: contain;
    background-position: right;
    background-repeat: no-repeat;
    min-height: 100vh;
    min-width: 100%;
    max-width: 720px;
    background-color: rgba(34, 42, 54, 0.95);
    @media screen and (max-width: 380px) {
        max-width: 375px;
        background-position: top;

    }
`

// const Photo = styled.img`
//    width: 50%;
//     height: 100%;
// `

// const StyledLink = styled.link``

const MainLink = styled.a`
    display: flex;
    gap: 5px;
    transition: transform 0.3s ease-in-out;

    &:hover {
        cursor: pointer;
        transform: scale(1.05);
    }
`

const MainLinkText = styled.span``

// const StDiv = styled.div`
//     background-image: url(${photo});
//     background-size: contain;
//     background-position: right;
//     background-repeat: no-repeat;
//     min-height: 100vh;
//     //min-width: 100%;
//     //max-width: 720px;
// `

const TextWrapper = styled.div`
    display: flex;
    flex-direction: column;
    //justify-content: center;
    //align-items: center;
    padding-top: 175px;
    padding-bottom: 140px;
    height: 100vh;
    @media screen and (max-width: 380px) {
        //padding-top: 0;
        padding-top: 490px;
    }
    
`