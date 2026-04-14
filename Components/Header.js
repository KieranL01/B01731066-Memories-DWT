import React from "react";
import styled from "styled-components/native";

let today = new Date().toISOString().slice(0, 10);

export default function Header() {
  return (
    <ComponentContainer>
      <HeaderText>Memories </HeaderText>
      <HeaderList>{today} </HeaderList>
    </ComponentContainer>
  );
}

const ComponentContainer = styled.View`
  marginTop: 20px;
  height: 100px;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

const HeaderText = styled.Text`
  color: white;
  font-family: poppins-bold;
  font-size: 30px;
`;

const HeaderList = styled.Text`
  color: white;
  font-family: poppins-bold;
  font-size: 20px;
  margin-right: 20px;
`;
