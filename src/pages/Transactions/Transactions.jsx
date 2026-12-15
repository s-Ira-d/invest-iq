import { useState } from "react";
import Header from "../../components/Header/Header";
import { HomeContainer, HeroSection } from "../Home/Home.styled";

import {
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

import ExpensesForm from "./ExpensesForm";
import IncomeForm from "./IncomeForm";
import calculationsIcon from "../../assets/Vector.png";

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
    </HomeContainer>
  );
};

export default Transactions;
