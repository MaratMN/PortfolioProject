import styled from "styled-components";
import {Icon} from "../../../components/icon/Icon.tsx";

type CardPropsType = {
    iconId: string
    title: string;
    whiteColor?: boolean;
}

export const Card = (props: CardPropsType) => {
    return (
        <StyledCard>
            <Icon iconId={props.iconId} width={"30px"} height={"30px"} viewBox={"0 0 30 30"}/>
            {props.whiteColor && <SpecializationWhite>{props.title}</SpecializationWhite>}
            {!props.whiteColor && <Specialization>{props.title}</Specialization>}
        </StyledCard>
    );
};

const StyledCard = styled.div`
    padding: 35px 30px;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    gap:10px;
    background-color: #C4C4C4 ;
    &:first-child {
        background-color: #676cdb;
    }
    
   
`
const Specialization = styled.h4`
    font-family: 'Poppins', sans-serif;
    font-weight: 700;
    font-size: 20px;
    line-height: 1.2;
    max-width: 106px;
    color: #222a36;
    `
const SpecializationWhite = styled.h4`
    font-family: 'Poppins', sans-serif;
    font-weight: 700;
    font-size: 20px;
    line-height: 1.2;
    max-width: 106px;
    color: #fff;
`