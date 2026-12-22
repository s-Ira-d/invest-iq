import styled from "styled-components";

export const HomeContainer = styled.main`
  width: 100%;
  min-height: 100vh;
  margin: 0;
  background-color: #ffffff;
`;

export const HeroSection = styled.section`
  width: 100%;
  height: 583px;
  position: relative;
  background-color: #f5f6fb;
  border-bottom-left-radius: 100px;

  @media (min-width: 768px) and (max-width: 1024px) {
    height: 820px;
    border-bottom-left-radius: 80px;
  }

  @media (max-width: 767px) {
    height: 780px;
    border-bottom-left-radius: 60px;
    overflow: hidden;
  }
`;

export const HeroTitle = styled.h1`
  position: absolute;
  width: 385px;
  height: 120px;
  top: 268px;
  left: 230px;
  margin: 0;
  font-family: "Roboto", sans-serif;
  font-size: 102px;
  font-weight: 900;
  line-height: 1.15;
  color: #000000;

  @media (min-width: 768px) and (max-width: 1024px) {
    width: 100%;
    height: auto;
    top: 45px;
    left: 50%;
    transform: translateX(-50%);
    text-align: center;
    font-size: 82px;
  }
  @media (max-width: 767px) {
    width: 100%;
    height: auto;
    top: 45px;
    left: 50%;
    transform: translateX(-50%);
    text-align: center;
    font-size: clamp(48px, 13vw, 72px);
  }
`;

export const HeroSubtitle = styled.p`
  position: absolute;
  height: 19px;
  top: 388px;
  left: 302px;
  margin: 0;
  font-family: "Roboto", sans-serif;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 2.88px;
  color: #52555f;

  @media (min-width: 768px) and (max-width: 1024px) {
    width: 100%;
    top: 140px;
    left: 0;
    text-align: center;
  }

  @media (max-width: 767px) {
    width: 100%;
    top: 140px;
    left: 0;
    text-align: center;
    font-size: 12px;
    letter-spacing: 2.4px;
  }
`;

export const LoginCard = styled.div`
  position: absolute;
  width: 436px;
  height: 535px;
  top: 173px;
  left: 734px;
  background-color: #ffffff;
  border-radius: 30px;
  box-shadow: 0px 10px 60px #aab2c533;

  @media (min-width: 768px) and (max-width: 1024px) {
    top: 205px;
    left: 50%;
    transform: translateX(-50%);
  }

  @media (max-width: 767px) {
    width: calc(100% - 32px);
    max-width: 436px;
    height: 535px;
    top: 205px;
    left: 50%;
    transform: translateX(-50%);
  }
`;

export const GoogleButton = styled.button`
  position: absolute;
  width: 122px;
  height: 40px;
  top: 98px;
  left: 157px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  border: none;
  border-radius: 26px;
  background-color: #f6f7fb;
  cursor: pointer;
  box-shadow: 1px 2px 3px 0px #aab2c533;

  @media (max-width: 767px) {
    left: 50%;
    transform: translateX(-50%);
  }
`;

export const GoogleIcon = styled.img`
  width: 17.58px;
  height: 18px;
`;

export const GoogleText = styled.span`
  font-family: "Roboto", sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: #000000;
`;

export const GoogleInfo = styled.p`
  position: absolute;
  width: 265px;
  height: 28px;
  top: 50px;
  left: 86px;
  margin: 0;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.48px;
  color: #52555f;

  @media (max-width: 767px) {
    width: calc(100% - 40px);
    left: 50%;
    transform: translateX(-50%);
    text-align: center;
  }
`;

export const LoginHint = styled.p`
  position: absolute;
  width: 265px;
  height: 28px;
  top: 168px;
  left: 86px;
  margin: 0;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.48px;
  color: #52555f;

  @media (max-width: 767px) {
    width: calc(100% - 40px);
    left: 50%;
    transform: translateX(-50%);
    text-align: center;
  }
`;

export const EmailLabel = styled.p`
  position: absolute;
  width: 265px;
  height: 14px;
  top: 216px;
  left: 86px;
  margin: 0;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.48px;
  color: #000000;

  @media (max-width: 767px) {
    width: calc(100% - 40px);
    left: 50%;
    transform: translateX(-50%);
  }
`;

export const EmailInput = styled.input`
  position: absolute;
  width: 265px;
  height: 52px;
  top: 240px;
  left: 86px;
  box-sizing: border-box;
  padding: 0 14px;
  border: none;
  border-radius: 30px;
  background-color: #f5f6fb;
  font-family: "Roboto", sans-serif;
  font-size: 12px;

  @media (max-width: 767px) {
    width: calc(100% - 40px);
    left: 50%;
    transform: translateX(-50%);
  }
`;

export const PasswordLabel = styled.p`
  position: absolute;
  width: 259px;
  height: 14px;
  top: 322px;
  left: 86px;
  margin: 0;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  color: #000000;

  @media (max-width: 767px) {
    width: calc(100% - 40px);
    left: 50%;
    transform: translateX(-50%);
  }
`;

export const PasswordInput = styled.input`
  position: absolute;
  width: 265px;
  height: 52px;
  top: 346px;
  left: 86px;
  box-sizing: border-box;
  padding: 0 14px;
  border: none;
  border-radius: 30px;
  background-color: #f6f7fb;
  font-family: "Roboto", sans-serif;
  font-size: 12px;

  @media (max-width: 767px) {
    width: calc(100% - 40px);
    left: 50%;
    transform: translateX(-50%);
  }
`;

export const LoginButton = styled.button`
  position: absolute;
  width: 125px;
  height: 44px;
  top: 438px;
  left: 86px;
  border: none;
  border-radius: 16px;
  background-color: #ff751d;
  font-family: "Roboto", sans-serif;
  cursor: pointer;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.24px;
  color: #ffffff;
  box-shadow: 1px 3px 5px 0px #ff6b0859;

  @media (max-width: 767px) {
    width: calc(50% - 25px);
    left: 20px;
  }
`;

export const RegisterButton = styled.button`
  position: absolute;
  width: 125px;
  height: 44px;
  top: 438px;
  left: 226px;
  border: none;
  border-radius: 16px;
  background-color: #f5f6fb;
  font-family: "Roboto", sans-serif;
  cursor: pointer;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.24px;
  color: #52555f;
  box-shadow: 1px 3px 5px 0px #52555f26;

  @media (max-width: 767px) {
    width: calc(50% - 25px);
    left: auto;
    right: 20px;
  }
`;

export const HeroImage = styled.img`
  position: absolute;
  width: 84px;
  height: 84px;
  top: ${({ $top }) => $top}px;
  left: ${({ $left }) => $left}px;
  transform: rotate(${({ $rotate }) => $rotate}deg);

  @media (max-width: 1024px) {
    display: none;
  }
`;

export const HeroShadow = styled.div`
  position: absolute;
  width: ${({ $width }) => $width}px;
  height: 18px;
  top: ${({ $top }) => $top}px;
  left: ${({ $left }) => $left}px;
  background-color: #f5f6fb;
  border-radius: 50%;

  @media (max-width: 1024px) {
    display: none;
  }
`;

export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(0, 0, 0, 0.45);
`;

export const RegisterModal = styled.div`
  position: relative;
  width: 436px;
  min-height: 194px;
  padding: 40px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  background-color: #ffffff;
  border-radius: 30px;
  box-shadow: 0px 10px 60px #aab2c533;

  @media (max-width: 767px) {
    width: calc(100% - 32px);
    max-width: 436px;
    padding: 35px 24px;
  }
`;

export const ModalCloseButton = styled.button`
  position: absolute;
  top: 20px;
  right: 24px;
  border: none;
  background: transparent;
  font-size: 28px;
  color: #52555f;
  cursor: pointer;
`;

export const ModalTitle = styled.h2`
  margin: 10px 0;
  font-family: "Roboto", sans-serif;
  font-size: 20px;
  font-weight: 700;
  color: #000000;
`;

export const ModalInput = styled.input`
  width: 100%;
  height: 52px;
  box-sizing: border-box;
  padding: 0 14px;
  border: none;
  border-radius: 30px;
  background-color: #f6f7fb;
  font-family: "Roboto", sans-serif;
  font-size: 14px;
`;

export const ModalSubmitButton = styled.button`
  width: 100%;
  height: 44px;
  border: none;
  border-radius: 16px;
  background-color: #ff751d;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 700;
  color: #ffffff;
  cursor: pointer;
`;

export const ErrorText = styled.span`
  position: absolute;
  top: ${({ $top }) => $top}px;
  left: 86px;
  width: 265px;
  height: 12px;
  display: block;
  font-family: "Roboto", sans-serif;
  font-size: 10px;
  font-weight: 400;
  line-height: 100%;
  color: #eb5757;

  @media (max-width: 767px) {
    width: calc(100% - 40px);
    left: 50%;
    transform: translateX(-50%);
  }
`;

export const LoginError = styled.span`
  position: absolute;
  top: 410px;
  left: 86px;
  width: 265px;
  font-family: "Roboto", sans-serif;
  font-size: 10px;
  font-weight: 400;
  line-height: 100%;
  color: #eb5757;

  @media (max-width: 767px) {
    width: calc(100% - 40px);
    left: 50%;
    transform: translateX(-50%);
  }
`;

export const ModalError = styled.p`
  margin: 0;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  color: #ff0000;
`;
