import React from 'react';
import { HeaderContainer, Logo } from '../components/Header';
import { FooterContainer, SocialLinks } from '../components/Footer';
import { Button } from '../components/Button';
import backgroundPattern from '../assets/pattern.svg';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import styled from 'styled-components';

const Hero = styled.section`
  background: ${props => props.theme.colors.background} url(${backgroundPattern}) repeat;
  text-align: center;
  padding: 4rem 1rem;
`;

const Title = styled.h1`
  color: ${props => props.theme.colors.primary};
  font-family: ${props => props.theme.fonts.heading};
  font-size: 2rem;
  margin-bottom: 1.5rem;
`;

const Main = styled.main`
  min-height: 20vh; /* altura reduzida */
`;

const FooterText = styled.p`
  margin: 0.5rem 0;
`;

const Home = () => (
  <>
    <HeaderContainer>
      <Logo src={require('../assets/logo.svg').default} alt="DineEase" />
    </HeaderContainer>
    <Hero>
      <Title>Saboreie delícias no conforto do seu lar!</Title>
      <Button>Peça Agora</Button>
    </Hero>
    <Main />
    <FooterContainer>
      <Logo src={require('../assets/logo.svg').default} alt="DineEase" />
      <SocialLinks>
        <a href="#"><FaGithub /></a>
        <a href="#"><FaLinkedin /></a>
        <a href="#"><FaInstagram /></a>
      </SocialLinks>
      <FooterText>
        A DineEase conecta você aos melhores estabelecimentos; a entrega e qualidade ficam por conta deles.
      </FooterText>
      <FooterText>© {new Date().getFullYear()} RNT Projects. All rights reserved.</FooterText>
    </FooterContainer>
  </>
);

export default Home;
