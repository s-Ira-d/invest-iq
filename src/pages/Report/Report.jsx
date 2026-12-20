import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header/Header";
import { HomeContainer, HeroSection } from "../Home/Home.styled";

import {
  BackArrow,
  ReportContent,
  ReportTopSection,
  BackButton,
  PeriodBlock,
  PeriodLabel,
  PeriodControls,
  PeriodArrow,
  PeriodText,
  ReportSummary,
  SummaryItem,
  SummaryLabel,
  SummaryValue,
  SummaryDivider,
  ReportCategories,
  SectionSwitcher,
  SwitchArrow,
  SwitchTitle,
  CategoryGrid,
  CategoryCard,
  CategoryAmount,
  CategoryIcon,
  CategoryName,
  BalanceLabel,
  BalanceAmountButton,
  ConfirmBalanceButton,
  BalanceFieldWrapper,
  BalanceCurrency,
  BalanceTooltip,
  TooltipMainText,
  TooltipSecondaryText,
} from "./Report.styled";
import productsIcon from "../../assets/Group 62.png";
import alcoholIcon from "../../assets/Group 62.png";
import entertainmentIcon from "../../assets/Group 62.png";
import healthIcon from "../../assets/Group 62.png";
import transportIcon from "../../assets/Group 62.png";
import homeIcon from "../../assets/Group 62.png";
import technologyIcon from "../../assets/Group 62.png";
import utilitiesIcon from "../../assets/Group 62.png";
import sportIcon from "../../assets/Group 62.png";
import educationIcon from "../../assets/Group 62.png";
import otherIcon from "../../assets/Group 62.png";
import salaryIcon from "../../assets/Group 62.png";
import bonusIcon from "../../assets/Group 62.png";
import giftsIcon from "../../assets/Group 62.png";
import saleIcon from "../../assets/Group 62.png";
import sideJobIcon from "../../assets/Group 62.png";
import otherIncomeIcon from "../../assets/Group 62.png";

const months = [
  "СІЧЕНЬ",
  "ЛЮТИЙ",
  "БЕРЕЗЕНЬ",
  "КВІТЕНЬ",
  "ТРАВЕНЬ",
  "ЧЕРВЕНЬ",
  "ЛИПЕНЬ",
  "СЕРПЕНЬ",
  "ВЕРЕСЕНЬ",
  "ЖОВТЕНЬ",
  "ЛИСТОПАД",
  "ГРУДЕНЬ",
];

const expenseCategories = [
  { name: "Продукти", icon: productsIcon },
  { name: "Алкоголь", icon: alcoholIcon },
  { name: "Розваги", icon: entertainmentIcon },
  { name: "Здоров'я", icon: healthIcon },
  { name: "Транспорт", icon: transportIcon },
  { name: "Все для дому", icon: homeIcon },
  { name: "Техніка", icon: technologyIcon },
  { name: "Комуналка, зв'язок", icon: utilitiesIcon },
  { name: "Спорт, хобі", icon: sportIcon },
  { name: "Навчання", icon: educationIcon },
  { name: "Інше", icon: otherIcon },
];

const incomeCategories = [
  { name: "Зарплата", icon: salaryIcon },
  { name: "Бонуси", icon: bonusIcon },
  { name: "Подарунки", icon: giftsIcon },
  { name: "Продаж", icon: saleIcon },
  { name: "Підробіток", icon: sideJobIcon },
  { name: "Інше", icon: otherIncomeIcon },
];

const formatAmount = (amount) =>
  amount.toLocaleString("uk-UA", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const getSavedItems = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
};

const Report = () => {
  const navigate = useNavigate();

  const [balance, setBalance] = useState(
    () => localStorage.getItem("balance") || "00.00",
  );

  const [period, setPeriod] = useState(() => new Date());
  const [activeTab, setActiveTab] = useState("expenses");

  const expenses = getSavedItems("expenses");
  const incomes = getSavedItems("incomes");

  const selectedMonth = period.getMonth() + 1;
  const selectedYear = period.getFullYear();

  const isSelectedPeriod = (item) => {
    if (!item.date) return false;

    const [, month, year] = item.date.split(".");

    return Number(month) === selectedMonth && Number(year) === selectedYear;
  };

  const periodExpenses = expenses.filter(isSelectedPeriod);
  const periodIncomes = incomes.filter(isSelectedPeriod);

  const totalExpenses = periodExpenses.reduce(
    (sum, item) => sum + Number(item.amount),
    0,
  );

  const totalIncomes = periodIncomes.reduce(
    (sum, item) => sum + Number(item.amount),
    0,
  );

  const categories =
    activeTab === "expenses" ? expenseCategories : incomeCategories;

  const currentItems =
    activeTab === "expenses" ? periodExpenses : periodIncomes;

  const categoryTotals = categories.map((category) => {
    const total = currentItems
      .filter((item) => item.category === category.name)
      .reduce((sum, item) => sum + Number(item.amount), 0);

    return {
      ...category,
      amount: total,
    };
  });

  const maxAmount = Math.max(
    ...categoryTotals.map((category) => category.amount),
    0,
  );

  const handleBalanceConfirm = () => {
    const value = balance.trim().replace(",", ".");

    if (value === "" || !/^\d+(\.\d{1,2})?$/.test(value)) {
      return;
    }

    const formattedBalance = Number(value).toFixed(2);

    setBalance(formattedBalance);
    localStorage.setItem("balance", formattedBalance);
  };

  const changePeriod = (direction) => {
    setPeriod(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() + direction, 1),
    );
  };

  const changeTab = () => {
    setActiveTab((prev) => (prev === "expenses" ? "incomes" : "expenses"));
  };

  return (
    <>
      <HomeContainer>
        <Header />

        <HeroSection>
          <ReportContent>
            <ReportTopSection>
              <BackButton onClick={() => navigate("/transactions")}>
                <BackArrow>←</BackArrow>
                Повернутись на головну
              </BackButton>

              <BalanceLabel>Баланс:</BalanceLabel>

              <BalanceFieldWrapper>
                <BalanceAmountButton
                  type="text"
                  value={balance}
                  onChange={(e) => setBalance(e.target.value)}
                />

                <BalanceCurrency>UAH</BalanceCurrency>

                <BalanceTooltip>
                  <TooltipMainText>
                    Привіт! Для початку роботи внесіть свій поточний баланс
                    рахунку!
                  </TooltipMainText>

                  <TooltipSecondaryText>
                    Ви не можете витрачати гроші, поки їх у Вас немає :)
                  </TooltipSecondaryText>
                </BalanceTooltip>
              </BalanceFieldWrapper>

              <ConfirmBalanceButton onClick={handleBalanceConfirm}>
                ПІДТВЕРДИТИ
              </ConfirmBalanceButton>

              <PeriodBlock>
                <PeriodLabel>Поточний період</PeriodLabel>

                <PeriodControls>
                  <PeriodArrow
                    $direction="left"
                    onClick={() => changePeriod(-1)}
                  />

                  <PeriodText>
                    {months[period.getMonth()]}
                    <br />
                    {period.getFullYear()}
                  </PeriodText>

                  <PeriodArrow
                    $direction="right"
                    onClick={() => changePeriod(1)}
                  />
                </PeriodControls>
              </PeriodBlock>
            </ReportTopSection>

            <ReportSummary>
              <SummaryItem>
                <SummaryLabel>Витрати:</SummaryLabel>
                <SummaryValue $type="expense">
                  - {formatAmount(totalExpenses)} грн.
                </SummaryValue>
              </SummaryItem>

              <SummaryDivider />

              <SummaryItem>
                <SummaryLabel>Доходи:</SummaryLabel>
                <SummaryValue $type="income">
                  + {formatAmount(totalIncomes)} грн.
                </SummaryValue>
              </SummaryItem>
            </ReportSummary>

            <ReportCategories>
              <SectionSwitcher>
                <SwitchArrow $direction="left" onClick={changeTab}>
                  {" "}
                </SwitchArrow>

                <SwitchTitle>
                  {activeTab === "expenses" ? "ВИТРАТИ" : "ДОХОДИ"}
                </SwitchTitle>

                <SwitchArrow $direction="right" onClick={changeTab}>
                  {" "}
                </SwitchArrow>
              </SectionSwitcher>

              <CategoryGrid>
                {categoryTotals.map((category) => (
                  <CategoryCard key={category.name}>
                    <CategoryAmount>
                      {formatAmount(category.amount)}
                    </CategoryAmount>

                    <CategoryIcon src={category.icon} alt={category.name} />

                    <CategoryName>{category.name}</CategoryName>
                  </CategoryCard>
                ))}
              </CategoryGrid>
            </ReportCategories>
          </ReportContent>
        </HeroSection>
      </HomeContainer>
    </>
  );
};

export default Report;
