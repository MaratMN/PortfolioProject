import styled from "styled-components";

import {Skill} from "./Skill.tsx";
// import {FlexWrapper} from "../../../components/FlexWrapper.tsx";
import {Container} from "../../../components/Container.tsx";


export const Skills = () => {
    return (
        <StyledSkills>
            <Container>
                <SkillsWrapper>
                    <Skill iconId={"figma"}/>
                    <Skill iconId={"html"}/>
                    <Skill iconId={"css"}/>
                    <Skill iconId={"sass"}/>
                    <Skill iconId={"react"}/>
                </SkillsWrapper>
            </Container>
        </StyledSkills>
    );
};

const StyledSkills = styled.section`
    min-height: 200px;
    background-color: #000;
`

const SkillsWrapper = styled.div`
display: flex;
justify-content: space-between;
align-items: center;
    @media screen and (max-width: 380px) {
      gap: 50px;
    }`