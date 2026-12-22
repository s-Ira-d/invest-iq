import styled from "styled-components";

export const HeaderContainer = styled.header`
  width: 100%;
  height: 56px;
  background-color: #ffffff;
  position: relative;
`;

export const Logo = styled.img`
  position: absolute;
  width: 39px;
  height: 31px;
  left: 26px;
  top: 12px;
  object-fit: contain;

  @media (min-width: 320px) and (max-width: 480px) {
    left: 15px;
  }
`;

export const LogoText = styled.span`
  position: absolute;
  left: 48px;
  top: 21px;

  font-family: "Roboto", sans-serif;
  font-size: 16px;
  font-weight: 800;
  letter-spacing: 0.8px;
  line-height: 1;
  color: #000000;

  @media (min-width: 320px) and (max-width: 480px) {
    left: 37px;
  }
`;

export const UserInfo = styled.div`
  position: absolute;
  right: clamp(15px, 3vw, 44px);
  top: 0;
  height: 56px;

  display: flex;
  align-items: center;

  @media (min-width: 320px) and (max-width: 480px) {
    right: 15px;
  }
`;

export const UserAvatar = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;

  display: flex;
  align-items: center;
  justify-content: center;

  background-color: #f5f6fa;
  color: #52555f;

  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 700;
`;

export const UserName = styled.span`
  width: 64px;
  height: 14px;
  margin-left: 10px;

  display: flex;
  align-items: center;

  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  line-height: 100%;
  color: #52555f;

  @media (min-width: 320px) and (max-width: 480px) {
    display: none;
  }
`;

export const HeaderDivider = styled.div`
  width: 1px;
  height: 36px;
  margin-left: 20px;

  background-color: #e0e5eb;

  @media (min-width: 320px) and (max-width: 480px) {
    display: none;
  }
`;

export const LogoutButton = styled.button`
  width: 66px;
  height: 14px;
  margin-left: 19px;
  padding: 0;

  display: flex;
  align-items: center;

  border: none;
  background: transparent;
  cursor: pointer;

  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  line-height: 100%;
  color: #52555f;
  text-decoration: underline;

  @media (max-width: 480px) {
    width: 20px;
    height: 20px;
    margin-left: 15px;
    justify-content: center;

    span {
      display: none;
    }
  }
`;

export const LogoutIcon = styled.img`
  display: none;
  width: 20px;
  height: 20px;
  object-fit: contain;

  display: none;

  @media (max-width: 480px) {
    display: block;
  }
`;

export const LogoutModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;

  display: flex;
  align-items: center;
  justify-content: center;

  background: rgba(0, 0, 0, 0.35);
`;

export const LogoutModal = styled.div`
  position: relative;

  width: 380px;
  height: 194px;
  box-sizing: border-box;

  border-radius: 30px;
  background-color: #ffffff;

  box-shadow: 10px 10px 30px 0px #52555f66;

  @media (min-width: 320px) and (max-width: 480px) {
    width: calc(100% - 40px);
    max-width: 380px;
  }
`;

export const LogoutCloseButton = styled.button`
  position: absolute;
  top: 34px;
  right: 20px;

  width: 16px;
  height: 16px;
  padding: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  border: none;
  background: transparent;

  font-family: "Roboto", sans-serif;
  font-size: 24px;
  font-weight: 400;
  line-height: 1;
  color: #52555f;

  cursor: pointer;
`;

export const LogoutModalTitle = styled.h2`
  position: absolute;

  width: 281px;
  height: 20px;
  top: 55px;
  left: 50%;
  transform: translateX(-50%);

  margin: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  font-family: "Roboto", sans-serif;
  font-size: 14px;
  font-weight: 500;
  line-height: 100%;
  letter-spacing: 2%;
  color: #52555f;

  @media (min-width: 320px) and (max-width: 480px) {
    max-width: calc(100% - 50px);
    white-space: nowrap;
  }
`;

export const LogoutModalActions = styled.div`
  position: absolute;

  top: 90px;
  left: 50%;
  transform: translateX(-50%);

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;

  @media (min-width: 320px) and (max-width: 480px) {
    gap: 10px;
  }
`;

export const LogoutConfirmButton = styled.button`
  width: 125px;
  height: 44px;
  padding: 0;

  border: none;
  border-radius: 16px;
  background-color: #ff751d;

  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 700;
  color: #ffffff;

  cursor: pointer;

  @media (min-width: 320px) and (max-width: 480px) {
    width: 115px;
  }
`;

export const LogoutCancelButton = styled.button`
  width: 125px;
  height: 44px;
  padding: 0;

  border: 2px solid #f5f6fb;
  border-radius: 16px;
  background-color: #ffffff;

  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 700;
  color: #52555f;

  cursor: pointer;

  @media (min-width: 320px) and (max-width: 480px) {
    width: 115px;
  }
`;
