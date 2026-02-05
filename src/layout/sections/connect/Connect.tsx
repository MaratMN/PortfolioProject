import styled from "styled-components";
import {Icon} from "../../../components/icon/Icon.tsx";
import {FlexWrapper} from "../../../components/FlexWrapper.tsx";
import {Container} from "../../../components/Container.tsx";


export const Connect = () => {
    return (
        <StyledConnect>
            <Container>
                <FlexWrapper direction="row" justify="space-between" gap="50px">
                    <FlexWrapper direction="column" gap="30px" maxWidth="440px">
                        <Name>Let’s Connect</Name>
                        <ConnectList>
                            <ConnectItem>
                                <ConnectLink>
                                    <Icon iconId={"dribble"} width={"25px"} height={"25px"} viewBox={"0 0 25 25"}/>
                                </ConnectLink>
                            </ConnectItem>
                            <ConnectItem>
                                <ConnectLink>
                                    <Icon iconId={"up"} width={"25px"} height={"25px"} viewBox={"0 0 25 25"}/>
                                </ConnectLink>
                            </ConnectItem>
                            <ConnectItem>
                                <ConnectLink>
                                    <Icon iconId={"youtube"} width={"25px"} height={"25px"} viewBox={"0 0 25 25"}/>
                                </ConnectLink>
                            </ConnectItem>
                            <ConnectItem>
                                <ConnectLink>
                                    <Icon iconId={"linkedin"} width={"25px"} height={"25px"} viewBox={"0 0 25 25"}/>
                                </ConnectLink>
                            </ConnectItem>
                            <ConnectItem>
                                <ConnectLink>
                                    <Icon iconId={"github"} width={"25px"} height={"25px"} viewBox={"0 0 25 25"}/>
                                </ConnectLink>
                            </ConnectItem>
                        </ConnectList>
                    </FlexWrapper>
                    <StyledForm>
                        <FlexWrapper direction="column">
                            <FiledLabel>Your name:</FiledLabel>
                            <Field/>
                        </FlexWrapper>
                        <FlexWrapper direction="column">
                            <FiledLabel>Your email address:</FiledLabel>
                            <Field/>
                        </FlexWrapper>
                        <FlexWrapper direction="column">
                            <FiledLabel>Tell about the project:</FiledLabel>
                            <Field/>
                        </FlexWrapper>
                        <FlexWrapper direction="row" gap={"10px"}>
                            <ConnectBtn type="submit">Send
                                <Icon iconId={"arrowRight"} width={"30px"} height={"30px"} viewBox={"0 0 30 30"}/>
                            </ConnectBtn>
                        </FlexWrapper>
                    </StyledForm>
                </FlexWrapper>
            </Container>
        </StyledConnect>
    );
};

const StyledConnect = styled.section`
    background-color: #000;
    height: 70vh;
    padding: 100px 0;
`

const Name = styled.h2`
    font-family: "Poppins", sans-serif;
    font-weight: 700;
    font-size: 100px;
    line-height: 120%;`
const ConnectList = styled.ul`
    display: flex;
    flex-direction: row;
    gap: 50px;`

const ConnectItem = styled.li`
    transition: transform 0.3s ease-in-out;

    &:hover {
        cursor: pointer;
        transform: scale(1.5);
    }`

const ConnectLink = styled.a`

`

const StyledForm = styled.form`
    display: flex;
    flex-direction: column;
    gap: 40px;
    max-width: 500px;
    width: 100%;
`

const Field = styled.input`
    border: none;
    border-bottom: 1px solid rgba(255, 255, 255, 0.71);
    background: transparent;
    width: 100%;
    color: white;
    height: 60px;
    font-size: 24px;
`

const FiledLabel = styled.label`
    font-family: "Poppins", sans-serif;
    font-weight: 500;
    font-size: 30px;
    line-height: 120%;
`
const ConnectBtn = styled.button`
    display: flex;
    border: none;
    align-items: center;
    background-color: transparent;
    font-family: "Poppins", sans-serif;
    font-weight: 500;
    font-size: 30px;
    line-height: 1.2;
    color: #676cdb;
    gap: 40px;
    transition: transform 0.3s ease-in-out;

    &:hover {
        cursor: pointer;
        transform: translateX(10px);
    }


`
// const FormLink = styled.a`
// display: flex;
//     gap: 40px;
// `
