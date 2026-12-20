import { useState } from "react";
import Header from "../../components/Header/Header";
import { HomeContainer, HeroSection } from "../Home/Home.styled";

import {
  HeroImage,
  ReportImages,
  TransactionsCard,
  ExpensesTab,
  IncomeTab,
  BalanceLabel,
  BalanceAmountButton,
  ConfirmBalanceButton,
  GoToCalculationsText,
  CalculationsIcon,
  BalanceFieldWrapper,
  BalanceCurrency,
  BalanceTooltip,
  TooltipMainText,
  TooltipSecondaryText,
} from "./Transactions.styled";
import image1 from "../../assets/background1.svg";
import image2 from "../../assets/background2.svg";
import image3 from "../../assets/background3.svg";
import ExpensesForm from "./ExpensesForm";
import IncomeForm from "./IncomeForm";
import calculationsIcon from "../../assets/grafic.svg";

import { useNavigate } from "react-router-dom";

const Transactions = () => {
  const [activeTab, setActiveTab] = useState("expenses");
  const navigate = useNavigate();
  const [balance, setBalance] = useState(
    () => localStorage.getItem("balance") || "00.00",
  );

  const handleBalanceChange = (e) => {
    setBalance(e.target.value);
  };

  const handleBalanceConfirm = () => {
    const value = balance.trim().replace(",", ".");

    if (value === "" || !/^\d+(\.\d{1,2})?$/.test(value)) {
      return;
    }

    setBalance(value);
    localStorage.setItem("balance", value);
  };
  return (
    <HomeContainer>
      <Header />

      <HeroSection>
        <BalanceLabel>Баланс:</BalanceLabel>
        <BalanceFieldWrapper>
          <BalanceAmountButton
            type="text"
            value={balance}
            onChange={handleBalanceChange}
          />

          <BalanceCurrency>UAH</BalanceCurrency>

          <BalanceTooltip>
            <TooltipMainText>
              Привіт! Для початку роботи внесіть свій поточний баланс рахунку!
            </TooltipMainText>

            <TooltipSecondaryText>
              Ви не можете витрачати гроші, поки їх у Вас немає :)
            </TooltipSecondaryText>
          </BalanceTooltip>
        </BalanceFieldWrapper>
        <ConfirmBalanceButton onClick={handleBalanceConfirm}>
          ПІДТВЕРДИТИ
        </ConfirmBalanceButton>
        <GoToCalculationsText onClick={() => navigate("/report")}>
          Перейти до розрахунків
        </GoToCalculationsText>
        <CalculationsIcon src={calculationsIcon} alt="розрахунки" />
        <TransactionsCard>
          <ExpensesTab
            $active={activeTab === "expenses"}
            onClick={() => setActiveTab("expenses")}
          >
            ВИТРАТИ
          </ExpensesTab>

          <IncomeTab
            $active={activeTab === "income"}
            onClick={() => setActiveTab("income")}
          >
            ДОХІД
          </IncomeTab>

          {activeTab === "expenses" ? (
            <ExpensesForm balance={balance} setBalance={setBalance} />
          ) : (
            <IncomeForm balance={balance} setBalance={setBalance} />
          )}
        </TransactionsCard>
      </HeroSection>
      <ReportImages>
        <HeroImage src={image1} alt="" $top={146.32} $left={10} $rotate={0} />

        <HeroImage
          src={image3}
          alt=""
          $top={224.33}
          $left={144.01}
          $rotate={8.89}
        />
      </ReportImages>
    </HomeContainer>
  );
};

export default Transactions;
