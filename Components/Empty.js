import styled from "styled-components/native";
import React, { useState, useEffect, useRef } from 'react';

export default function Empty() {
  const [theme, setTheme] = useState(lighttheme);

  return (
    <ComponentContainer>
      <EmptyImage
        source={require("../assets/images/emptytodo-removebg-preview.png")}
      />
      <EmptyText theme={theme}>Make Some Memories!</EmptyText>
    </ComponentContainer>
  );
}

const lighttheme = {
  background: "black",
  text: "white",
  bg: "white"
};

const darktheme = {
      text: "black",
      bg: "white"
}
const ComponentContainer = styled.View`
  align-items: center;
  justify-content: center;
  height: 650px;
`;

const EmptyImage = styled.Image`
  width: 350px;
  height: 200px;
`;

const EmptyText = styled.Text`
  color: ${props => props.theme.text};
  font-family: poppins-bold;
  margin-top: 30px;
  font-size: 30px;
`;

