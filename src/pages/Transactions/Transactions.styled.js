import styled from "styled-components";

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
`;

export const DateIcon = styled.img`
  position: absolute;
  width: 20px;
  height: 20px;
  top: 45px;
  left: 20px;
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
`;

export const SecondDivider = styled(FieldDivider)`
  left: 475px;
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
`;

export const TableHeader = styled.div`
  position: absolute;
  width: 760px;
  height: 38px;
  top: 136px;
  left: 20px;

  background-color: #f5f6fb;
  border-radius: 16px 16px 0 0;
`;

export const TableRowsContainer = styled.div`
  position: absolute;
  top: 174px;
  left: 20px;

  width: 760px;
  height: 360px;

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
`;

export const DateTitle = styled(TableTitle)`
  left: 20px;
`;

export const DescriptionTitle = styled(TableTitle)`
  left: 124px;
`;

export const CategoryTitle = styled(TableTitle)`
  left: 385px;
`;

export const AmountTitle = styled(TableTitle)`
  left: 595px;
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
`;

export const RowDeleteIcon = styled.img`
  position: absolute;
  width: 18px;
  height: 18px;
  left: 670px;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
`;

export const SummaryTable = styled.div`
  position: absolute;
  width: 230px;
  height: 278px;
  top: 136px;
  left: 810px;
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
`;
export const CalculationsIcon = styled.img`
  position: absolute;
  width: 14px;
  height: 14px;
  top: 68px;
  left: 1220px;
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
`;
