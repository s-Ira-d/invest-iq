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
  background-color: #fefefe;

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
  background-color: #fefefe;

  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.24px;
  color: #000000;

  cursor: pointer;
`;
