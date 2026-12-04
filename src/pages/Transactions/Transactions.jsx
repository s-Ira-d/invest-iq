import Header from "../../components/Header/Header";
import { HomeContainer, HeroSection } from "../Home/Home.styled";
import {
  TransactionsCard,
  ExpensesTab,
  IncomeTab,
} from "./Transactions.styled";

const Transactions = () => {
  return (
    <HomeContainer>
      <Header />

      <HeroSection>
        <TransactionsCard>
          <ExpensesTab>ВИТРАТИ</ExpensesTab>
          <IncomeTab>ДОХІД</IncomeTab>
        </TransactionsCard>
      </HeroSection>
    </HomeContainer>
  );
};

export default Transactions;
