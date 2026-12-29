import styled from "styled-components";
import { HeroSection } from "../Home/Home.styled";

export const TransactionsHeroSection = styled(HeroSection)`
  @media (min-width: 768px) and (max-width: 850px) {
    height: 850px;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    height: 610px;
    overflow: hidden;
  }
`;

export const TransactionsCard = styled.div`
  position: absolute;
  width: 1060px;
  height: 579px;
  top: 188px;
  left: 50%;
  transform: translateX(-50%);
  box-sizing: border-box;
  border-radius: 0 30px 30px 30px;
  background-color: #ffffff;
  box-shadow: 0px 10px 60px 0px #aab2c533;
  overflow: visible;
  @media (min-width: 768px) and (max-width: 1024px) {
    width: calc(100% - 40px);
  }

  @media (min-width: 768px) and (max-width: 850px) {
    height: 870px;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    width: calc(100% - 24px);
    height: 422px;
    border-radius: 0 20px 20px 20px;
    background-color: transparent;
    box-shadow: none;
    overflow: hidden;
  }
`;

export const ExpensesTab = styled.button`
  position: absolute;
  top: -39px;
  left: 0;
  width: 138px;
  height: 40px;
  padding: 0;
  border: none;
  border-radius: 20px 20px 0 0;
  background-color: ${({ $active }) => ($active ? "#ffffff" : "#fafbfd")};
  color: ${({ $active }) => ($active ? "#ff751d" : "#000000")};
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.24px;
  cursor: pointer;

  @media (min-width: 320px) and (max-width: 767px) {
    top: 382px;
    bottom: auto;
    left: 8px;
    width: calc(50% - 12px);
    height: 40px;
    border-radius: 14px;
  }
`;

export const IncomeTab = styled.button`
  position: absolute;
  top: -39px;
  left: 138px;
  width: 138px;
  height: 40px;
  padding: 0;
  border: none;
  border-radius: 20px 20px 0 0;
  background-color: ${({ $active }) => ($active ? "#ffffff" : "#fafbfd")};
  color: ${({ $active }) => ($active ? "#ff751d" : "#000000")};
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.24px;
  cursor: pointer;

  @media (min-width: 320px) and (max-width: 767px) {
    top: 382px;
    bottom: auto;
    left: calc(50% + 4px);
    width: calc(50% - 12px);
    height: 40px;
    border-radius: 14px;
  }
`;

export const DateIcon = styled.img`
  position: absolute;
  width: 20px;
  height: 20px;
  top: 45px;
  left: 20px;

  @media (min-width: 320px) and (max-width: 767px) {
    top: 25px;
    left: calc(50% - 48px);
    width: 18px;
    height: 18px;
  }
`;

export const DateText = styled.div`
  position: absolute;
  width: 74px;
  height: 40px;
  top: 50px;
  left: 50px;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 900;
  letter-spacing: 0.48px;
  color: #52555f;

  @media (min-width: 320px) and (max-width: 767px) {
    top: 29px;
    left: calc(50% - 23px);
    width: 74px;
    height: 20px;
    font-size: 11px;
  }
`;

export const FieldsContainer = styled.div`
  position: absolute;
  width: 601px;
  height: 44px;
  top: 33px;
  left: 147px;
  box-sizing: border-box;
  background-color: #ffffff;
  border: 2px solid #f5f6fb;
  border-radius: 16px 16px 16px 0;

  @media (min-width: 768px) and (max-width: 1024px) {
    left: 120px;
    width: calc(100% - 140px);
  }

  @media (min-width: 320px) and (max-width: 767px) {
    display: ${({ $mobileFormOpen }) => ($mobileFormOpen ? "block" : "none")};
    top: 70px;
    left: 12px;
    width: calc(100% - 24px);
    height: 132px;
    border: none;
    border-radius: 14px;
    background: #ffffff;
    box-shadow: 0px 4px 15px #aab2c533;
    overflow: visible;

    .mobile-description {
      top: 0;
      left: 0;
      width: 100%;
      height: 42px;
      padding: 0 14px;
    }

    .mobile-category {
      top: 44px;
      left: 0;
      width: 100%;
      height: 42px;
      padding: 0 14px;
    }

    .mobile-amount {
      top: 88px;
      left: 0;
      width: 100%;
      height: 42px;
      padding: 0 42px 0 14px;
    }

    .mobile-category-arrow {
      top: 65px;
      left: auto;
      right: 16px;
    }

    .mobile-calculator {
      top: 99px;
      left: auto;
      right: 12px;
    }

    .mobile-first-divider {
      top: 42px;
      left: 0;
      width: 100%;
      height: 2px;
    }

    .mobile-second-divider {
      top: 86px;
      left: 0;
      width: 100%;
      height: 2px;
    }

    .mobile-category-dropdown {
      top: 86px;
      left: 0;
      width: 100%;
      max-height: 180px;
    }
  }
`;

export const DescriptionField = styled.input`
  position: absolute;
  top: 0;
  left: 0;
  width: 289px;
  height: 40px;
  box-sizing: border-box;
  padding-left: 19px;
  display: flex;
  align-items: center;
  border: none;
  outline: none;
  background: transparent;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.24px;
  color: #52555f;

  &::placeholder {
    color: #c7ccdc;
    opacity: 1;
  }

  @media (min-width: 768px) and (max-width: 1024px) {
    width: 48%;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    width: 100%;
    height: 42px;
    padding: 0 14px;
  }
`;

export const CategoryField = styled.div`
  position: absolute;
  top: 0;
  left: 289px;
  width: 188px;
  height: 40px;
  box-sizing: border-box;
  padding-left: 20px;
  display: flex;
  align-items: center;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.24px;
  color: ${({ $selected }) => ($selected ? "#52555f" : "#c7ccdc")};
  cursor: pointer;

  @media (min-width: 768px) and (max-width: 1024px) {
    left: 48%;
    width: 31%;
    padding-left: 12px;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    top: 44px;
    left: 0;
    width: 100%;
    height: 42px;
    padding: 0 14px;
  }
`;

export const AmountField = styled.input`
  position: absolute;
  top: 0;
  left: 525px;
  width: 126px;
  height: 40px;
  box-sizing: border-box;
  padding-left: 2px;
  display: flex;
  align-items: center;
  border: none;
  outline: none;
  background: transparent;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.24px;
  color: #52555f;

  &::placeholder {
    color: #c7ccdc;
    opacity: 1;
  }

  @media (min-width: 768px) and (max-width: 1024px) {
    left: 79%;
    width: 21%;
    padding-right: 25px;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    top: 88px;
    left: 0;
    width: 100%;
    height: 42px;
    padding: 0 42px 0 14px;
  }
`;

export const CategoryArrow = styled.div`
  position: absolute;
  top: 50%;
  left: 445px;
  width: 6px;
  height: 6px;
  border-right: 2px solid #c7ccdc;
  border-bottom: 2px solid #c7ccdc;
  transform: translateY(-50%)
    rotate(${({ $open }) => ($open ? "225deg" : "45deg")});
  cursor: pointer;
  z-index: 2;

  @media (min-width: 768px) and (max-width: 1024px) {
    left: 75%;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    top: 65px;
    left: auto;
    right: 16px;
  }
`;

export const CategoryDropdown = styled.div`
  position: absolute;
  top: 44px;
  left: 289px;
  width: 188px;
  max-height: 220px;
  overflow-y: auto;
  box-sizing: border-box;
  background-color: #ffffff;
  border: 2px solid #f5f6fb;
  border-radius: 0 0 12px 12px;
  z-index: 20;

  @media (min-width: 768px) and (max-width: 1024px) {
    left: 48%;
    width: 31%;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    top: 86px;
    left: 0;
    width: 100%;
    max-height: 180px;
  }
`;

export const CategoryOption = styled.div`
  width: 100%;
  min-height: 34px;
  box-sizing: border-box;
  padding: 0 18px;
  display: flex;
  align-items: center;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.24px;
  color: #52555f;
  cursor: pointer;

  &:hover {
    background-color: #f5f6fb;
  }
`;

export const CalculatorIcon = styled.img`
  position: absolute;
  width: 20px;
  height: 20px;
  top: 10px;
  left: 561px;

  @media (min-width: 768px) and (max-width: 1024px) {
    left: auto;
    right: 8px;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    top: 99px;
    left: auto;
    right: 12px;
    width: 18px;
    height: 18px;
  }
`;

export const FieldDivider = styled.div`
  position: absolute;
  top: 0;
  width: 2px;
  height: 40px;
  background-color: #f5f6fb;
`;

export const FirstDivider = styled(FieldDivider)`
  left: 289px;

  @media (min-width: 768px) and (max-width: 1024px) {
    left: 48%;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    top: 42px;
    left: 0;
    width: 100%;
    height: 2px;
  }
`;

export const SecondDivider = styled(FieldDivider)`
  left: 475px;

  @media (min-width: 768px) and (max-width: 1024px) {
    left: 79%;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    top: 86px;
    left: 0;
    width: 100%;
    height: 2px;
  }
`;

export const EnterButton = styled.button`
  position: absolute;
  top: 33px;
  left: 775px;
  width: 125px;
  height: 44px;
  padding: 0;
  border: none;
  border-radius: 16px;
  background-color: #ff751d;
  cursor: pointer;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.24px;
  color: #ffffff;

  @media (min-width: 768px) and (max-width: 1024px) {
    top: 88px;
    left: 120px;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    display: ${({ $mobileFormOpen }) => ($mobileFormOpen ? "block" : "none")};
    top: 220px;
    left: 12px;
    width: calc(50% - 18px);
    height: 42px;
    border-radius: 14px;
  }
`;

export const ClearButton = styled.button`
  position: absolute;
  top: 33px;
  left: 915px;
  width: 125px;
  height: 44px;
  padding: 0;
  border: 2px solid #f6f7fc;
  border-radius: 16px;
  background-color: #ffffff;
  cursor: pointer;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.24px;
  color: #52555f;

  @media (min-width: 768px) and (max-width: 1024px) {
    top: 88px;
    left: 260px;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    display: ${({ $mobileFormOpen }) => ($mobileFormOpen ? "block" : "none")};
    top: 220px;
    left: calc(50% + 6px);
    width: calc(50% - 18px);
    height: 42px;
    border-radius: 14px;
  }
`;

export const TableHeader = styled.div`
  position: absolute;
  width: 760px;
  height: 38px;
  top: 136px;
  left: 20px;
  background-color: #f5f6fb;
  border-radius: 16px 16px 0 0;

  @media (min-width: 851px) and (max-width: 1024px) {
    width: calc(100% - 310px);
  }

  @media (min-width: 768px) and (max-width: 850px) {
    top: 150px;
    width: calc(100% - 40px);
  }

  @media (min-width: 320px) and (max-width: 767px) {
    display: none;
  }
`;

export const TableRowsContainer = styled.div`
  position: absolute;
  top: 174px;
  left: 20px;
  width: 760px;
  height: 306px;
  bottom: auto;
  overflow-y: auto;
  overflow-x: hidden;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-thumb {
    background-color: #ff751d;
    border-radius: 10px;
  }

  &::-webkit-scrollbar-track {
    background-color: #f5f6fb;
    border-radius: 10px;
  }

  scrollbar-color: #ff751d #f5f6fb;
  scrollbar-width: thin;

  @media (min-width: 851px) and (max-width: 1024px) {
    width: calc(100% - 310px);
  }

  @media (min-width: 768px) and (max-width: 850px) {
    top: 188px;
    width: calc(100% - 40px);
  }
@media (min-width: 320px) and (max-width: 767px) {
  display: ${({ $mobileFormOpen }) => ($mobileFormOpen ? "none" : "flex")};
  position: absolute;
  top: 70px;
  left: 12px;
  right: 12px;
  bottom: auto;
  width: auto;
  height: 306px;
  flex-direction: column;
  overflow-y: auto;
  overflow-x: hidden;
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
  outline: none;

  &::-webkit-scrollbar {
    width: 3px;
  }

  &::-webkit-scrollbar-thumb {
    background-color: #ff751d;
    border-radius: 10px;
  }

  &::-webkit-scrollbar-track {
    background-color: transparent;
  }
}

    &::-webkit-scrollbar-thumb {
      background-color: #ff751d;
      border-radius: 10px;
    }

    &::-webkit-scrollbar-track {
      background-color: transparent;
    }
  }
`;

const TableTitle = styled.div`
  position: absolute;
  top: 0;
  height: 38px;
  display: flex;
  align-items: center;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.24px;
  color: #000000;

  @media (min-width: 320px) and (max-width: 767px) {
    height: 36px;
    font-size: 10px;
    letter-spacing: 0;
  }
`;

export const DateTitle = styled(TableTitle)`
  left: 20px;

  @media (min-width: 768px) and (max-width: 1024px) {
    left: 2.6%;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    left: 8px;
  }
`;

export const DescriptionTitle = styled(TableTitle)`
  left: 124px;

  @media (min-width: 768px) and (max-width: 1024px) {
    left: 16.3%;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    left: 25%;
  }
`;

export const CategoryTitle = styled(TableTitle)`
  left: 385px;

  @media (min-width: 768px) and (max-width: 1024px) {
    left: 50.7%;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    display: none;
  }
`;

export const AmountTitle = styled(TableTitle)`
  left: 595px;

  @media (min-width: 768px) and (max-width: 1024px) {
    left: 78.3%;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    left: 67%;
  }
`;

export const TableRow = styled.div`
  position: relative;
  flex: 0 0 40px;
  width: 760px;
  height: 40px;
  box-sizing: border-box;
  background-color: #ffffff;
  border-top: 2px solid #f5f6fb;
  border-right: 6px solid #f5f6fb;
  border-bottom: 2px solid #f5f6fb;
  border-left: 2px solid #f5f6fb;

  &:not(:first-child) {
    border-top: 0;
  }

  @media (min-width: 768px) and (max-width: 1024px) {
    width: 100%;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    position: relative;
    display: flex;
    flex: 0 0 34px;
    width: 100%;
    height: 34px;
    box-sizing: border-box;
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    outline: none;

    &:empty {
      display: none;
    }
  }
`;

export const RowDate = styled.div`
  position: absolute;
  left: 20px;
  top: 0;
  width: 84px;
  height: 100%;
  display: flex;
  align-items: center;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.48px;
  color: #52555f;

  @media (min-width: 768px) and (max-width: 1024px) {
    left: 2.6%;
    width: 12%;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    left: 4px;
    top: 17px;
    width: 70px;
    height: 15px;
    font-size: 9px;
    letter-spacing: 0;
  }
`;

export const RowDescription = styled.div`
  position: absolute;
  left: 124px;
  top: 0;
  width: 188px;
  height: 100%;
  display: flex;
  align-items: center;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.48px;
  color: #52555f;

  @media (min-width: 768px) and (max-width: 1024px) {
    left: 16.3%;
    width: 31%;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    left: 4px;
    top: 0;
    width: 58%;
    height: 18px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    font-size: 12px;
    letter-spacing: 0;
  }
`;

export const RowCategory = styled.div`
  position: absolute;
  left: 385px;
  top: 0;
  width: 116px;
  height: 100%;
  display: flex;
  align-items: center;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.48px;
  color: #52555f;

  @media (min-width: 768px) and (max-width: 1024px) {
    left: 50.7%;
    width: 20%;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    display: flex;
    left: 78px;
    top: 17px;
    width: 48%;
    height: 15px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    font-size: 9px;
    letter-spacing: 0;
  }
`;

export const RowAmount = styled.div`
  position: absolute;
  left: 555px;
  top: 0;
  width: 104px;
  height: 100%;
  display: flex;
  align-items: center;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.48px;
  color: #e7192e;

  @media (min-width: 768px) and (max-width: 1024px) {
    left: 73%;
    width: 15%;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    left: 66%;
    top: 0;
    width: 25%;
    height: 34px;
    font-size: 10px;
    letter-spacing: 0;
  }
`;

export const RowDeleteIcon = styled.img`
  position: absolute;
  width: 18px;
  height: 18px;
  left: 670px;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;

  @media (min-width: 768px) and (max-width: 1024px) {
    left: 90%;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    left: auto;
    right: 5px;
    width: 14px;
    height: 14px;
  }
`;

export const SummaryTable = styled.div`
  position: absolute;
  width: 230px;
  height: 278px;
  top: 136px;
  left: 810px;

  @media (min-width: 851px) and (max-width: 1024px) {
    left: calc(100% - 250px);
  }

  @media (min-width: 768px) and (max-width: 850px) {
    top: 570px;
    left: 20px;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    display: none;
  }
`;

export const SummaryTitle = styled.div`
  position: absolute;
  top: 0;
  left: 80px;
  width: auto;
  height: 38px;
  display: flex;
  align-items: center;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.24px;
  color: #000000;
`;

export const SummaryRow = styled.div`
  position: absolute;
  width: 230px;
  height: 38px;
  top: ${({ $top }) => $top}px;
  left: 0;
  background-color: #f5f6fb;
  border-radius: ${({ $top }) =>
    $top === 0 ? "15px 15px 0 0" : $top === 240 ? "0 0 15px 0" : "0"};
`;

export const SummaryMonth = styled.div`
  position: absolute;
  left: 22px;
  top: 0;
  width: 100px;
  height: 38px;
  display: flex;
  align-items: center;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.48px;
  color: #52555f;
`;

export const SummaryAmount = styled.div`
  position: absolute;
  left: 153px;
  top: 0;
  width: 84px;
  height: 38px;
  display: flex;
  align-items: center;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.48px;
  color: #52555f;
`;

export const IncomeRowAmount = styled(RowAmount)`
  color: #407946;
`;

export const BalanceLabel = styled.div`
  position: absolute;
  top: 70px;
  left: 540px;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.24px;
  color: #52555fb2;

  @media (min-width: 768px) and (max-width: 1024px) {
    top: 55px;
    left: 30%;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    top: 43px;
    left: 50%;
    transform: translate(-50%, 55px);
    white-space: nowrap;
  }
`;

export const BalanceAmountButton = styled.input`
  top: 55px;
  left: 0;
  z-index: 10;
  width: 125px;
  height: 44px;
  padding: 0 5px;
  box-sizing: border-box;
  border: 2px solid #ffffff;
  border-radius: 16px;
  background-color: #f5f6fb;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.24px;
  color: #000000;
  outline: none;

  @media (min-width: 320px) and (max-width: 767px) {
    width: 105px;
    height: 38px;
    font-size: 10px;
  }
`;

export const ConfirmBalanceButton = styled.button`
  position: absolute;
  top: 55px;
  left: 760px;
  width: 125px;
  height: 44px;
  padding: 0;
  border: 2px solid #ffffff;
  border-radius: 16px;
  background-color: #f5f6fb;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.24px;
  color: #52555fb2;

  @media (min-width: 768px) and (max-width: 1024px) {
    top: 40px;
    left: calc(40% + 140px);
  }

  @media (min-width: 320px) and (max-width: 767px) {
    top: 67px;
    left: calc(50% + 4px);
    transform: translateY(60px);
    width: 105px;
    height: 38px;
    font-size: 10px;
  }
`;

export const GoToCalculationsText = styled.button`
  position: absolute;
  top: 70px;
  left: 1050px;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.48px;
  color: #52555fb2;

  @media (min-width: 768px) and (max-width: 1024px) {
    top: 105px;
    left: 50%;
    transform: translateX(-50%);
    white-space: nowrap;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    position: static;
    transform: none;
    white-space: nowrap;
    font-size: 11px;
  }
`;

export const CalculationsIcon = styled.img`
  position: absolute;
  width: 14px;
  height: 14px;
  top: 68px;
  left: 1220px;

  @media (min-width: 768px) and (max-width: 1024px) {
    top: 105px;
    left: calc(50% + 80px);
  }

  @media (min-width: 320px) and (max-width: 767px) {
    position: static;
    width: 14px;
    height: 14px;
    display: block;
    flex: 0 0 14px;
  }
`;

export const BalanceTooltip = styled.div`
  position: absolute;
  z-index: 11;
  top: 60px;
  left: 2px;
  width: 294px;
  padding: 30px;
  box-sizing: border-box;
  background: linear-gradient(to bottom right, #1d346a, #031634);
  border-radius: 30px;
  color: #ffffff;
  font-family: "Roboto", sans-serif;
  font-size: 14px;
  line-height: 20px;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.2s ease;

  &::before {
    content: "";
    position: absolute;
    top: -11px;
    left: 50px;
    border-left: 12px solid transparent;
    border-right: 12px solid transparent;
    border-bottom: 12px solid #1d346a;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    display: none;
  }
`;

export const BalanceFieldWrapper = styled.div`
  position: absolute;
  top: 55px;
  left: 620px;
  width: 125px;
  height: 44px;
  z-index: 10;

  &:hover ${BalanceTooltip} {
    opacity: 1;
    visibility: visible;
  }

  @media (min-width: 768px) and (max-width: 1024px) {
    top: 40px;
    left: 40%;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    top: 67px;
    left: calc(50% - 109px);
    width: 105px;
    height: 38px;
    transform: translateY(60px);
  }
`;

export const BalanceCurrency = styled.span`
  position: absolute;
  top: 0;
  right: 17px;
  height: 44px;
  display: flex;
  align-items: center;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 700;
  color: #000000;
  pointer-events: none;

  @media (min-width: 320px) and (max-width: 767px) {
    right: 12px;
    height: 38px;
    font-size: 10px;
  }
`;

export const TooltipMainText = styled.div`
  font-family: "Roboto", sans-serif;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
`;

export const TooltipSecondaryText = styled.div`
  margin-top: 7px;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
`;

export const HeroImage = styled.img`
  position: absolute;
  width: 84px;
  height: 84px;
  top: ${({ $top }) => $top}px;
  left: ${({ $left }) => $left}px;
  transform: rotate(${({ $rotate }) => $rotate}deg);
`;

export const ReportImages = styled.div`
  position: relative;
  width: 100%;
  height: 200px;
  margin-top: 40px;

  @media (max-width: 767px) {
    display: none;
  }
`;

export const TopControls = styled.div`
  display: contents;

  @media (min-width: 768px) and (max-width: 1024px) {
    position: absolute;
    top: 40px;
    left: 9%;
    right: 9%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    z-index: 10;
  }
`;

export const BalanceControls = styled.div`
  display: contents;

  @media (min-width: 768px) and (max-width: 1024px) {
    display: flex;
    align-items: center;
    gap: 10px;
    flex: 0 1 auto;

    ${BalanceLabel} {
      position: static;
      flex: 0 0 auto;
      white-space: nowrap;
    }

    ${BalanceFieldWrapper} {
      position: relative;
      top: auto;
      left: auto;
      flex: 0 0 125px;
    }

    ${ConfirmBalanceButton} {
      position: static;
      flex: 0 0 125px;
      white-space: nowrap;
    }
  }
`;

export const CalculationsLink = styled.div`
  display: contents;

  @media (min-width: 768px) and (max-width: 1024px) {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 7px;
    flex: 0 0 auto;
    white-space: nowrap;

    ${GoToCalculationsText} {
      position: static;
      transform: none;
      white-space: nowrap;
    }

    ${CalculationsIcon} {
      position: static;
      display: block;
      flex: 0 0 14px;
      width: 14px;
      height: 14px;
    }
  }

  @media (min-width: 320px) and (max-width: 767px) {
    position: absolute;
    top: 28px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    width: max-content;
    white-space: nowrap;
  }
`;
