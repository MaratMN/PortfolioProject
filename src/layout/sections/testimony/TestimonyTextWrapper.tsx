
import {Icon} from "../../../components/icon/Icon.tsx";
import styled from "styled-components";

// type TestimonyTextWrapperPropsType = {
//     title: string;
// }

export const TestimonyTextWrapper = () => {
    return (
        <TextWrapper>
            <Icon iconId={"forging"} width={"47px"} height={"77px"} />
            <StyledText>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus elit sed risus. Maecenas eget condimentum velit, sit amet feugiat lectus. Class aptent taciti sociosqu ad litora torquent</StyledText>
            <BtnWrapper>
            <TestimonyBtn><Icon iconId={"arrow-left"}  width={"40px"} height={"40px"} viewBox={"0 0 40px 40px"} /></TestimonyBtn>
            <TestimonyBtnRight><Icon iconId={"arrow-right"} width={"40px"} height={"40px"} viewBox={"0 0 40px 40px"}/></TestimonyBtnRight>
            </BtnWrapper>
        </TextWrapper>
    );
};

const TextWrapper = styled.div`
display: flex;
flex-direction: column;
    justify-content: flex-start;
    margin-left: 15px;

    //@media screen and (max-width: 400px) {
    //    flex-direction: column;
    //
    //}
`

const TestimonyBtnRight = styled.button`
    display: flex;
    transition: transform 0.3s ease-in-out;
    &:hover{
        cursor: pointer;
        transform: translateX(10px);
    }
`
const TestimonyBtn = styled.button`
    display: flex;
    transition: transform 0.3s ease-in-out;
    &:hover{
        cursor: pointer;
        transform: translateX(-10px);
    }
`

const BtnWrapper = styled.div`
display: flex;
margin: 20px 0 0 12px;
`

const StyledText = styled.p`
    font-family: "Poppins", sans-serif;
    font-weight: 700;
    font-size: 20px;
    line-height: 1.8;
`