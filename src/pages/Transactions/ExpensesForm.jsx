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
} from "./Transactions.styled";

import calendar from "../../assets/calendar.png";
import calculator from "../../assets/calculator.png";
import deleteIcon from "../../assets/delete 2.png";

const ExpensesForm = () => {
  return (
    <>
      <DateIcon src={calendar} alt="календар" />
      <DateText>21.11.2019</DateText>

      <FieldsContainer>
        <DescriptionField>Опис товару</DescriptionField>
        <FirstDivider />
        <CategoryField>Категорія товару</CategoryField>
        <CategoryArrow />
        <SecondDivider />
        <AmountField>0,00</AmountField>
        <CalculatorIcon src={calculator} alt="калькулятор" />
      </FieldsContainer>

      <EnterButton>ВВЕСТИ</EnterButton>
      <ClearButton>ОЧИСТИТИ</ClearButton>

      <TableHeader>
        <DateTitle>ДАТА</DateTitle>
        <DescriptionTitle>ОПИС</DescriptionTitle>
        <CategoryTitle>КАТЕГОРІЯ</CategoryTitle>
        <AmountTitle>СУМА</AmountTitle>
      </TableHeader>

      {[172, 212, 252, 292, 332, 372, 412, 452, 492].map((top, index) => (
        <TableRow key={index} style={{ top: `${top}px` }}>
          <RowDate>
            {
              [
                "21.11.2019",
                "22.11.2019",
                "23.11.2019",
                "24.11.2019",
                "25.11.2019",
                "26.11.2019",
                "27.11.2019",
                "28.11.2019",
                "29.11.2019",
              ][index]
            }
          </RowDate>

          <RowDescription>
            {
              [
                "Продукти",
                "Кава",
                "Обід",
                "Таксі",
                "Покупки",
                "Книги",
                "Кіно",
                "Подарунок",
                "Транспорт",
              ][index]
            }
          </RowDescription>

          <RowCategory>
            {
              [
                "Продукти",
                "Кафе",
                "Розваги",
                "Транспорт",
                "Одяг",
                "Навчання",
                "Здоров'я",
                "Подарунки",
                "Інше",
              ][index]
            }
          </RowCategory>

          <RowAmount>
            {
              [
                "-250,00",
                "-80,00",
                "-120,00",
                "-45,00",
                "-350,00",
                "-90,00",
                "-60,00",
                "-180,00",
                "-75,00",
              ][index]
            }
          </RowAmount>

          <RowDeleteIcon src={deleteIcon} alt="видалити" />
        </TableRow>
      ))}

      <SummaryTable>
        <SummaryRow $top={0}>
          <SummaryTitle>ЗВЕДЕННЯ</SummaryTitle>
        </SummaryRow>

        {[
          { month: "ЛИСТОПАД", amount: "12 000.00" },
          { month: "ЖОВТЕНЬ", amount: "12 000.00" },
          { month: "ВЕРЕСЕНЬ", amount: "12 000.00" },
          { month: "СЕРПЕНЬ", amount: "12 000.00" },
          { month: "ЛИПЕНЬ", amount: "12 000.00" },
          { month: "ЧЕРВЕНЬ", amount: "12 000.00" },
        ].map((item, index) => (
          <SummaryRow key={item.month} $top={(index + 1) * 40}>
            <SummaryMonth>{item.month}</SummaryMonth>
            <SummaryAmount>{item.amount}</SummaryAmount>
          </SummaryRow>
        ))}
      </SummaryTable>
    </>
  );
};

export default ExpensesForm;
