import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Logo,
  LogoText,
  HeaderContainer,
  UserInfo,
  UserAvatar,
  UserName,
  HeaderDivider,
  LogoutButton,
  LogoutIcon,
  LogoutModalOverlay,
  LogoutModal,
  LogoutModalTitle,
  LogoutModalActions,
  LogoutConfirmButton,
  LogoutCancelButton,
  LogoutCloseButton,
} from "./Header.styled";
import logo from "../../assets/logo.svg";
import logoutIcon from "../../assets/logout.svg";
import { useAuth } from "../../context/AuthContext";
import { toast } from "react-toastify";

const Header = () => {
  const { user, logout } = useAuth();
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);
  const navigate = useNavigate();

  const handleConfirmLogout = () => {
    logout();
    setIsLogoutOpen(false);
    toast.success("ви успішно вийшли з акаунта");
    navigate("/");
  };

  return (
    <HeaderContainer>
      <Logo src={logo} alt="InvestIQ logo" />
      <LogoText>INVESTIQ</LogoText>

      {user && (
        <UserInfo>
          <UserAvatar>{user.name.charAt(0).toUpperCase()}</UserAvatar>

          <UserName>{user.name}</UserName>

          <HeaderDivider />

          <LogoutButton
            onClick={() => setIsLogoutOpen(true)}
            aria-label="Вийти з акаунта"
          >
            <span>Вийти</span>
            <LogoutIcon src={logoutIcon} alt="" />
          </LogoutButton>
        </UserInfo>
      )}

      {isLogoutOpen && (
        <LogoutModalOverlay>
          <LogoutModal>
            <LogoutCloseButton onClick={() => setIsLogoutOpen(false)}>
              ×
            </LogoutCloseButton>

            <LogoutModalTitle>Ви дійсно хочете вийти?</LogoutModalTitle>

            <LogoutModalActions>
              <LogoutConfirmButton onClick={handleConfirmLogout}>
                ТАК
              </LogoutConfirmButton>

              <LogoutCancelButton onClick={() => setIsLogoutOpen(false)}>
                НІ
              </LogoutCancelButton>
            </LogoutModalActions>
          </LogoutModal>
        </LogoutModalOverlay>
      )}
    </HeaderContainer>
  );
};

export default Header;
