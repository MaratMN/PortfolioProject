import styled from "styled-components";
import {Icon} from "../../../components/icon/Icon.tsx";


type SkillPropsType = {
    iconId: string;
}

export const Skill = (props: SkillPropsType) => {
    return (
        <StyledSkill>
<Icon iconId={props.iconId} width={"100px"} height={"100px"} viewBox={"0 0 100 100"}/>
        </StyledSkill>
    );
};

const StyledSkill = styled.div`
    //height: 100%;
    margin-top: 50px;
`