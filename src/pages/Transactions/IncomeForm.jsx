import {
  DateIcon,
  DateText,
  FieldsContainer,
  DescriptionField,
  CategoryField,
  AmountField,
  CategoryArrow,
  CalculatorIcon,
  FirstDivider,
  SecondDivider,
  EnterButton,
  ClearButton,
  TableHeader,
  TableRowsContainer,
  DateTitle,
  DescriptionTitle,
  CategoryTitle,
  AmountTitle,
  TableRow,
  RowDate,
  RowDescription,
  RowCategory,
  IncomeRowAmount,
  RowDeleteIcon,
  SummaryTable,
  SummaryTitle,
  SummaryRow,
  SummaryMonth,
  SummaryAmount,
  CategoryDropdown,
  CategoryOption,
} from "./Transactions.styled";

import { useState, useRef, useEffect } from "react";
import calendar from "../../assets/calendar.svg";
import calculator from "../../assets/calculator.svg";
import deleteIcon from "../../assets/delete.svg";

const getTodayDate = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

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

const IncomeForm = ({ balance, setBalance }) => {
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [selectedDate, setSelectedDate] = useState(getTodayDate);
  const [isMobileFormOpen, setIsMobileFormOpen] = useState(false);

  const [incomes, setIncomes] = useState(() => {
    const savedIncomes = localStorage.getItem("incomes");
    return savedIncomes ? JSON.parse(savedIncomes) : [];
  });

  useEffect(() => {
    localStorage.setItem("incomes", JSON.stringify(incomes));
  }, [incomes]);

  const dateInputRef = useRef(null);

  const formattedDate = new Date(`${selectedDate}T00:00:00`).toLocaleDateString(
    "uk-UA",
  );

  const [selectedCategory, setSelectedCategory] = useState("");
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);

  const today = new Date();

  const monthlyIncomes = Array.from({ length: 6 }, (_, index) => {
    const date = new Date(today.getFullYear(), today.getMonth() - index, 1);
    const monthIndex = date.getMonth();
    const year = date.getFullYear();

    const total = incomes.reduce((sum, income) => {
      const [, incomeMonth, incomeYear] = income.date.split(".");

      if (
        Number(incomeMonth) === monthIndex + 1 &&
        Number(incomeYear) === year
      ) {
        return sum + Number(income.amount);
      }

      return sum;
    }, 0);

    return {
      month: months[monthIndex],
      amount: total,
    };
  });

  const categories = [
    "Зарплата",
    "Бонуси",
    "Подарунки",
    "Продаж",
    "Підробіток",
    "Інше",
  ];

  const toggleCategory = () => {
    setIsCategoryOpen((prev) => !prev);
  };

  const openDatePicker = () => {
    setIsMobileFormOpen(true);
    dateInputRef.current?.showPicker();
  };

  const handleAddIncome = () => {
    const normalizedAmount = amount.trim().replace(",", ".");

    if (
      !description.trim() ||
      !selectedCategory ||
      !normalizedAmount ||
      !/^\d+(\.\d{1,2})?$/.test(normalizedAmount) ||
      Number(normalizedAmount) <= 0
    ) {
      return;
    }

    const newIncome = {
      id: Date.now(),
      date: formattedDate,
      description: description.trim(),
      category: selectedCategory,
      amount: Number(normalizedAmount),
    };

    setIncomes((prev) => [...prev, newIncome]);

    const currentBalance = Number(String(balance).trim().replace(",", "."));
    const updatedBalance = currentBalance + Number(normalizedAmount);
    const newBalance = updatedBalance.toFixed(2);

    setBalance(newBalance);
    localStorage.setItem("balance", newBalance);

    setDescription("");
    setSelectedCategory("");
    setAmount("");
    setSelectedDate(getTodayDate());
    setIsCategoryOpen(false);
    setIsMobileFormOpen(false);
  };

  const handleClear = () => {
    setIncomes([]);
  };

  const handleDeleteIncome = (id) => {
    setIncomes((prev) => prev.filter((income) => income.id !== id));
  };

  return (
    <>
      <DateIcon src={calendar} alt="календар" onClick={openDatePicker} />

      <DateText>{formattedDate}</DateText>

      <input
        ref={dateInputRef}
        type="date"
        value={selectedDate}
        onChange={(e) => {
          setSelectedDate(e.target.value);
          setIsMobileFormOpen(true);
        }}
        style={{
          position: "absolute",
          width: "1px",
          height: "1px",
          opacity: 0,
          pointerEvents: "none",
        }}
      />

      <FieldsContainer $mobileFormOpen={isMobileFormOpen}>
        <DescriptionField
          className="mobile-description"
          type="text"
          placeholder="Опис прибутку"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <FirstDivider className="mobile-first-divider" />

        <CategoryField
          className="mobile-category"
          $selected={Boolean(selectedCategory)}
          onClick={toggleCategory}
        >
          {selectedCategory || "Категорія прибутку"}
        </CategoryField>

        <CategoryArrow
          className="mobile-category-arrow"
          $open={isCategoryOpen}
          onClick={toggleCategory}
        />

        {isCategoryOpen && (
          <CategoryDropdown className="mobile-category-dropdown">
            {categories.map((category) => (
              <CategoryOption
                key={category}
                onClick={() => {
                  setSelectedCategory(category);
                  setIsCategoryOpen(false);
                }}
              >
                {category}
              </CategoryOption>
            ))}
          </CategoryDropdown>
        )}

        <SecondDivider className="mobile-second-divider" />

        <AmountField
          className="mobile-amount"
          type="text"
          inputMode="decimal"
          placeholder="0,00"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <CalculatorIcon
          className="mobile-calculator"
          src={calculator}
          alt="калькулятор"
        />
      </FieldsContainer>

      <EnterButton $mobileFormOpen={isMobileFormOpen} onClick={handleAddIncome}>
        ВВЕСТИ
      </EnterButton>

      <ClearButton $mobileFormOpen={isMobileFormOpen} onClick={handleClear}>
        ОЧИСТИТИ
      </ClearButton>

      <TableHeader>
        <DateTitle>ДАТА</DateTitle>
        <DescriptionTitle>ОПИС</DescriptionTitle>
        <CategoryTitle>КАТЕГОРІЯ</CategoryTitle>
        <AmountTitle>СУМА</AmountTitle>
      </TableHeader>

      <TableRowsContainer $mobileFormOpen={isMobileFormOpen}>
        {Array.from({ length: Math.max(9, incomes.length) }).map((_, index) => {
          const income = incomes[index];

          return (
            <TableRow key={income?.id || `empty-${index}`}>
              {income && (
                <>
                  <RowDate>{income.date}</RowDate>
                  <RowDescription>{income.description}</RowDescription>
                  <RowCategory>{income.category}</RowCategory>

                  <IncomeRowAmount>
                    {income.amount.toFixed(2).replace(".", ",")}
                  </IncomeRowAmount>

                  <RowDeleteIcon
                    src={deleteIcon}
                    alt="видалити"
                    onClick={() => handleDeleteIncome(income.id)}
                  />
                </>
              )}
            </TableRow>
          );
        })}
      </TableRowsContainer>

      <SummaryTable>
        <SummaryRow $top={0}>
          <SummaryTitle>ЗВЕДЕННЯ</SummaryTitle>
        </SummaryRow>

        {monthlyIncomes.map((item, index) => (
          <SummaryRow key={item.month} $top={(index + 1) * 40}>
            <SummaryMonth>{item.month}</SummaryMonth>
            <SummaryAmount>
              {item.amount.toFixed(2).replace(".", ",")}
            </SummaryAmount>
          </SummaryRow>
        ))}
      </SummaryTable>
    </>
  );
};

export default IncomeForm;
