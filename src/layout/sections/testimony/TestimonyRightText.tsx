import styled from "styled-components";
import {FlexWrapper} from "../../../components/FlexWrapper.tsx";


type TestimonyRightTextPropsType = {
    title: string;
    lastChild?: boolean;
    secondTitle: string;
}

export const TestimonyRightText = (props: TestimonyRightTextPropsType) => {
    return (
        <FlexWrapper direction="column" gap="10px">
            {props.lastChild && <Text>{props.title}</Text>}
            {!props.lastChild && <SimpleText>{props.title}</SimpleText>}
            <TestimonyStyledText>{props.secondTitle}</TestimonyStyledText>
        </FlexWrapper>
    );
};

const Text = styled.h3`
    font-weight: 700;
    font-size: 30px;
    line-height: 1.2;
    white-space: nowrap;
`

const SimpleText = styled.h3`
    font-weight: 700;
    font-size: 30px;
    line-height: 1.2;
`
const TestimonyStyledText = styled.span`
    font-weight: 700;
    font-size: 50px;
    line-height: 1.2;
    color: #676cdb;
`
