import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header/Header";
import { HomeContainer } from "../Home/Home.styled";
import {
  ReportHeroSection,
  ReportImages,
  HeroImage,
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
  ReportChart,
  ChartArea,
  ChartGridLines,
  ChartGridLine,
  ChartBars,
  ChartBarItem,
  ChartAmount,
  ChartBar,
  ChartDescription,
} from "./Report.styled";
import productsIcon from "../../assets/products_black.svg";
import alcoholIcon from "../../assets/cocktail.svg";
import entertainmentIcon from "../../assets/kite.svg";
import healthIcon from "../../assets/hands.svg";
import transportIcon from "../../assets/car.svg";
import homeIcon from "../../assets/couch.svg";
import technologyIcon from "../../assets/tools.svg";
import utilitiesIcon from "../../assets/invoice.svg";
import sportIcon from "../../assets/clay.svg";
import educationIcon from "../../assets/book.svg";
import otherIcon from "../../assets/invoice.svg";
import salaryIcon from "../../assets/salary_black.svg";
import bonusIcon from "../../assets/salary2.svg";
import giftsIcon from "../../assets/salary_black.svg";
import saleIcon from "../../assets/salary2.svg";
import sideJobIcon from "../../assets/salary_black.svg";
import otherIncomeIcon from "../../assets/salary2.svg";
import image1 from "../../assets/background1.svg";
import image2 from "../../assets/background2.svg";
import image3 from "../../assets/background3.svg";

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
  const [selectedCategory, setSelectedCategory] = useState(null);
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

  const chartItems = selectedCategory
    ? currentItems.filter((item) => item.category === selectedCategory)
    : [];

  const maxChartAmount = Math.max(
    ...chartItems.map((item) => Number(item.amount)),
    0,
  );

  const getChartBarHeight = (amount) => {
    if (maxChartAmount === 0) return 3;

    return Math.max((Number(amount) / maxChartAmount) * 230, 3);
  };

  const getChartBarWidth = (amount) => {
    if (maxChartAmount === 0) return 8;

    return Math.max((Number(amount) / maxChartAmount) * 100, 8);
  };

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
    setSelectedCategory(null);
  };

  const handleCategoryClick = (categoryName) => {
    setSelectedCategory((prev) =>
      prev === categoryName ? null : categoryName,
    );
  };

  return (
    <>
      <HomeContainer>
        <Header />

        <ReportHeroSection>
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
                  <CategoryCard
                    key={category.name}
                    $active={selectedCategory === category.name}
                    onClick={() => handleCategoryClick(category.name)}
                  >
                    <CategoryAmount>
                      {formatAmount(category.amount)}
                    </CategoryAmount>

                    <CategoryIcon
                      src={category.icon}
                      alt={category.name}
                      $active={selectedCategory === category.name}
                    />

                    <CategoryName $active={selectedCategory === category.name}>
                      {category.name}
                    </CategoryName>
                  </CategoryCard>
                ))}
              </CategoryGrid>
            </ReportCategories>

            {selectedCategory && (
              <ReportChart>
                <ChartArea>
                  <ChartGridLines
                    style={{
                      minWidth: `${Math.max(chartItems.length * 65, 0)}px`,
                    }}
                  >
                    {Array.from({ length: 9 }).map((_, index) => (
                      <ChartGridLine key={index} />
                    ))}
                  </ChartGridLines>

                  <ChartBars $minWidth={Math.max(chartItems.length * 65, 0)}>
                    {chartItems.length > 0 ? (
                      chartItems.map((item, index) => {
                        const barHeight = getChartBarHeight(item.amount);
                        const barWidth = getChartBarWidth(item.amount);

                        return (
                          <ChartBarItem key={item.id || index}>
                            <ChartDescription>
                              {item.description}
                            </ChartDescription>

                            <ChartBar
                              $height={barHeight}
                              $width={barWidth}
                              $orange={index % 3 === 0}
                            />

                            <ChartAmount $height={barHeight}>
                              {formatAmount(Number(item.amount))} грн
                            </ChartAmount>
                          </ChartBarItem>
                        );
                      })
                    ) : (
                      <ChartBarItem>
                        <ChartDescription>Немає даних</ChartDescription>
                        <ChartBar $height={3} $width={8} $orange />
                      </ChartBarItem>
                    )}
                  </ChartBars>
                </ChartArea>
              </ReportChart>
            )}
          </ReportContent>
        </ReportHeroSection>

        <ReportImages>
          <HeroImage src={image1} alt="" $top={146.32} $left={10} $rotate={0} />

          <HeroImage
            src={image2}
            alt=""
            $top={88.32}
            $left={1129}
            $rotate={0}
          />

          <HeroImage
            src={image3}
            alt=""
            $top={224.33}
            $left={144.01}
            $rotate={8.89}
          />
        </ReportImages>
      </HomeContainer>
    </>
  );
};

export default Report;
