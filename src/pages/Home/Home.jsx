import Header from "../../components/Header/Header";
import {
  HomeContainer,
  HeroSection,
  HeroTitle,
  HeroSubtitle,
  LoginCard,
  GoogleInfo,
  GoogleButton,
  GoogleIcon,
  GoogleText,
  LoginHint,
  EmailLabel,
  EmailInput,
  PasswordLabel,
  PasswordInput,
  LoginButton,
  RegisterButton,
  HeroImage,
  HeroShadow,
  ModalOverlay,
  RegisterModal,
  ModalCloseButton,
  ModalTitle,
  ModalInput,
  ModalSubmitButton,
  ErrorText,
  LoginError,
  ModalError,
} from "./Home.styled";
import googleIcon from "../../assets/Group.png";
import image1 from "../../assets/Rectangle 52.png";
import image2 from "../../assets/Rectangle 53.png";
import image3 from "../../assets/Rectangle 54.png";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Home = () => {
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [errors, setErrors] = useState({});
  const { register, login } = useAuth();
  const [loginError, setLoginError] = useState("");
  const [registerError, setRegisterError] = useState("");
  const navigate = useNavigate();

  const handleOpenRegister = () => {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = "це обов'язкове поле";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = "введіть коректну електронну пошту";
    }

    if (!password.trim()) {
      newErrors.password = "це обов'язкове поле";
    } else if (password.length < 6) {
      newErrors.password = "пароль має містити щонайменше 6 символів";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setIsRegisterOpen(true);
    }
  };

  const handleLogin = () => {
    setLoginError("");

    if (!email.trim() || !password.trim()) {
      setLoginError("заповніть електронну пошту та пароль");
      return;
    }

    try {
      login(email.trim(), password);
      setLoginError("");
      navigate("/transactions");
    } catch (error) {
      setLoginError(error.message);
    }
  };

  const handleRegister = () => {
    if (!name.trim()) {
      setRegisterError("введіть ваше ім'я");
      return;
    }

    try {
      register(name.trim(), email.trim(), password);
      navigate("/transactions");

      setIsRegisterOpen(false);
      setName("");
      setEmail("");
      setPassword("");
      setErrors({});
      setRegisterError("");
    } catch (error) {
      setRegisterError(error.message);
    }
  };

  return (
    <HomeContainer>
      <Header />

      <HeroSection>
        {/* <HeroImage src={image1} alt="" $top={146.32} $left={10} $rotate={0} />
        <HeroImage
          src={image1}
          alt=""
          $top={135.38}
          $left={245.07}
          $rotate={-71.98}
        />
        <HeroImage
          src={image1}
          alt=""
          $top={79.13}
          $left={627.82}
          $rotate={12.66}
        />
        <HeroImage
          src={image1}
          alt=""
          $top={70}
          $left={865.68}
          $rotate={132.01}
        />

        <HeroImage
          src={image2}
          alt=""
          $top={75.63}
          $left={121.32}
          $rotate={19.66}
        />
        <HeroImage
          src={image2}
          alt=""
          $top={129.87}
          $left={492.56}
          $rotate={34.73}
        />
        <HeroImage src={image2} alt="" $top={88.32} $left={1129} $rotate={0} />
        <HeroImage src={image2} alt="" $top={642} $left={321} $rotate={19.21} />

        <HeroImage
          src={image3}
          alt=""
          $top={224.33}
          $left={144.01}
          $rotate={8.89}
        />
        <HeroImage
          src={image3}
          alt=""
          $top={79.62}
          $left={378.3}
          $rotate={11.79}
        />
        <HeroImage
          src={image3}
          alt=""
          $top={654}
          $left={230}
          $rotate={-22.57}
        /> */}

        <HeroShadow $width={91} $top={782} $left={230} />
        <HeroShadow $width={88} $top={766} $left={340} />

        <HeroTitle>InvestIQ</HeroTitle>

        <HeroSubtitle>SMART FINANCE</HeroSubtitle>

        <LoginCard>
          <GoogleInfo>
            Ви можете авторизуватися за допомогою акаунта Google
          </GoogleInfo>

          <GoogleButton>
            <GoogleIcon src={googleIcon} alt="Google" />
            <GoogleText>Google</GoogleText>
          </GoogleButton>

          <LoginHint>
            Або увійти за допомогою ел. пошти та паролю після реєстрації
          </LoginHint>

          <EmailLabel>Електронна пошта:</EmailLabel>

          <EmailInput
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors((prev) => ({ ...prev, email: "" }));
            }}
          />

          {errors.email && <ErrorText $top={296}>{errors.email}</ErrorText>}

          <PasswordLabel>Пароль:</PasswordLabel>

          <PasswordInput
            type="password"
            placeholder="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setErrors((prev) => ({ ...prev, password: "" }));
            }}
          />

          {errors.password && (
            <ErrorText $top={402}>{errors.password}</ErrorText>
          )}

          <LoginButton onClick={handleLogin}>УВІЙТИ</LoginButton>

          {loginError && <LoginError>{loginError}</LoginError>}

          <RegisterButton onClick={handleOpenRegister}>
            РЕЄСТРАЦІЯ
          </RegisterButton>
        </LoginCard>
      </HeroSection>

      {isRegisterOpen && (
        <ModalOverlay>
          <RegisterModal>
            <ModalCloseButton onClick={() => setIsRegisterOpen(false)}>
              ×
            </ModalCloseButton>

            <ModalTitle>РЕЄСТРАЦІЯ</ModalTitle>

            <ModalInput
              type="text"
              placeholder="Ваше ім'я"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setRegisterError("");
              }}
            />

            {registerError && <ModalError>{registerError}</ModalError>}

            <ModalSubmitButton type="button" onClick={handleRegister}>
              ЗАРЕЄСТРУВАТИСЯ
            </ModalSubmitButton>
          </RegisterModal>
        </ModalOverlay>
      )}
    </HomeContainer>
  );
};

export default Home;
