import styled from "styled-components";
import {Icon} from "../icon/Icon.tsx";


type ButtonPropsType = {
    title: string
    withIcon?: boolean
    iconId?: string
    width?: string
    height?: string
    viewBox?: string
}

export const Button = (props: ButtonPropsType) => {
    return (
        <StyledButton>
            {props.withIcon && <Icon iconId={props.iconId} width={props.width} height={props.height} viewBox={props.viewBox}/>}
            {props.title}
        </StyledButton>
    );
};

const StyledButton = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #676cdb;
    min-width: 157px;
    min-height: 50px;
    font-family: "Poppins", sans-serif;
    font-weight: 500;
    font-size: 20px;
    color: #fff;
    gap: 10px;
    transition: transform 0.3s ease-in-out;
  
    &:hover{
        cursor: pointer;
        transform: scale(1.05);
    }
`
//
// const StyledSpan = styled.span`
//     font-weight: 500;
//     font-size: 20px;
//     color: #fff;
// `