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
  RowAmount,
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

const ExpensesForm = ({ balance, setBalance }) => {
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [selectedDate, setSelectedDate] = useState(getTodayDate);
  const [isMobileFormOpen, setIsMobileFormOpen] = useState(false);

  const [expenses, setExpenses] = useState(() => {
    const savedExpenses = localStorage.getItem("expenses");
    return savedExpenses ? JSON.parse(savedExpenses) : [];
  });

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const dateInputRef = useRef(null);

  const formattedDate = new Date(`${selectedDate}T00:00:00`).toLocaleDateString(
    "uk-UA",
  );

  const [selectedCategory, setSelectedCategory] = useState("");
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);

  const today = new Date();

  const monthlyExpenses = Array.from({ length: 6 }, (_, index) => {
    const date = new Date(today.getFullYear(), today.getMonth() - index, 1);
    const monthIndex = date.getMonth();
    const year = date.getFullYear();

    const total = expenses.reduce((sum, expense) => {
      const [, expenseMonth, expenseYear] = expense.date.split(".");

      if (
        Number(expenseMonth) === monthIndex + 1 &&
        Number(expenseYear) === year
      ) {
        return sum + Number(expense.amount);
      }

      return sum;
    }, 0);

    return {
      month: months[monthIndex],
      amount: total,
    };
  });

  const categories = [
    "Транспорт",
    "Продукти",
    "Здоров'я",
    "Алкоголь",
    "Розваги",
    "Все для дому",
    "Техніка",
    "Комуналка, зв'язок",
    "Спорт, хобі",
    "Навчання",
    "Інше",
  ];

  const toggleCategory = () => {
    setIsCategoryOpen((prev) => !prev);
  };

  const openDatePicker = () => {
    setIsMobileFormOpen(true);
    dateInputRef.current?.showPicker();
  };

  const handleAddExpense = () => {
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

    const newExpense = {
      id: Date.now(),
      date: formattedDate,
      description: description.trim(),
      category: selectedCategory,
      amount: Number(normalizedAmount),
    };

    setExpenses((prev) => [...prev, newExpense]);

    const currentBalance = Number(String(balance).trim().replace(",", "."));
    const updatedBalance = currentBalance - Number(normalizedAmount);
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
    setExpenses([]);
  };

  const handleDeleteExpense = (id) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id));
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
          placeholder="Опис товару"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <FirstDivider className="mobile-first-divider" />

        <CategoryField
          className="mobile-category"
          $selected={Boolean(selectedCategory)}
          onClick={toggleCategory}
        >
          {selectedCategory || "Категорія товару"}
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

      <EnterButton
        $mobileFormOpen={isMobileFormOpen}
        onClick={handleAddExpense}
      >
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
        {Array.from({ length: Math.max(9, expenses.length) }).map(
          (_, index) => {
            const expense = expenses[index];

            return (
              <TableRow key={expense?.id || `empty-${index}`}>
                {expense && (
                  <>
                    <RowDate>{expense.date}</RowDate>
                    <RowDescription>{expense.description}</RowDescription>
                    <RowCategory>{expense.category}</RowCategory>

                    <RowAmount>
                      -{expense.amount.toFixed(2).replace(".", ",")}
                    </RowAmount>

                    <RowDeleteIcon
                      src={deleteIcon}
                      alt="видалити"
                      onClick={() => handleDeleteExpense(expense.id)}
                    />
                  </>
                )}
              </TableRow>
            );
          },
        )}
      </TableRowsContainer>

      <SummaryTable>
        <SummaryRow $top={0}>
          <SummaryTitle>ЗВЕДЕННЯ</SummaryTitle>
        </SummaryRow>

        {monthlyExpenses.map((item, index) => (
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

export default ExpensesForm;
