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
  background-color: #ffffff;

  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.24px;
  color: #ff751d;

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
  background-color: #fafbfd;

  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.24px;
  color: #000000;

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

export const DescriptionField = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 289px;
  height: 40px;
  box-sizing: border-box;
  padding-left: 19px;

  display: flex;
  align-items: center;

  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.24px;
  color: #c7ccdc;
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
  color: #c7ccdc;
`;

export const AmountField = styled.div`
  position: absolute;
  top: 0;
  left: 525px;
  width: 126px;
  height: 40px;
  box-sizing: border-box;
  padding-left: 2px;

  display: flex;
  align-items: center;

  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.24px;
  color: #c7ccdc;
`;

export const CategoryArrow = styled.div`
  position: absolute;
  top: 50%;
  left: 445px;

  width: 6px;
  height: 6px;

  border-right: 2px solid #c7ccdc;
  border-bottom: 2px solid #c7ccdc;

  transform: translateY(-50%) rotate(45deg);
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
  position: absolute;
  width: 760px;
  height: 40px;
  left: 20px;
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
