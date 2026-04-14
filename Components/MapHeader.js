import React from "react";
import styled from "styled-components/native";

export default function MapHeader() {
  return (
    <ComponentContainer>
      <HeaderText>Make a Memory You'll Never Forget</HeaderText>
      <HeaderList>- Take a note of something you saw or experienced</HeaderList>
    </ComponentContainer>
  );
}

const ComponentContainer = styled.View`
  margin-top: 20px;
  margin-bottom: 30px;
  flex-direction: column;
  align-items: center;

`;

const HeaderText = styled.Text`
  color: white;
  font-family: poppins-bold;
  font-size: 18px;
`;

const HeaderList = styled.Text`
  text-align: center;
  margin-left: 10px;
  margin-right: 10px;
  padding-top: 20px;
  line-height: 20px;
  color: white;
  font-family: poppins-bold;
  font-size: 12px;
`;
