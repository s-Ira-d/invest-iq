import styled from "styled-components";

export const ReportContainer = styled.div`
  position: relative;
  width: 100%;
  min-height: 100vh;
  background: #ffffff;
  overflow: hidden;
`;

export const ReportBackground = styled.div`
  position: absolute;
  top: 56px;
  left: 0;
  width: 100%;
  height: 500px;
  background: #f5f6fb;
  border-bottom-left-radius: 100px;
`;

export const ReportContent = styled.div`
  position: relative;
  width: 1060px;
  max-width: calc(100% - 40px);
  margin: 0 auto;
  padding-top: 20px;
  padding-bottom: 40px;
`;

export const ReportTopSection = styled.div`
  height: 82px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  position: relative;
`;

export const BackButton = styled.button`
  position: absolute;
  left: 0;
  top: 16px;

  display: flex;
  align-items: center;
  gap: 8px;

  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;

  color: #52555fb2;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.48px;
`;

export const BalanceLabel = styled.div`
  position: absolute;
  top: 16px;
  left: 370px;

  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.24px;
  color: #52555fb2;
`;

export const BalanceAmountButton = styled.input`
  position: absolute;
  top: 0;
  left: 0;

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
  top: 2px;
  left: 605px;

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
  top: 2px;
  left: 460px;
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

export const PeriodBlock = styled.div`
  position: absolute;
  left: 930px;
  top: 0;
  width: 130px;
  height: 50px;
`;

export const PeriodLabel = styled.div`
  position: absolute;
  left: 15px;
  top: 0;

  color: #52555fb2;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.48px;
`;

export const PeriodControls = styled.div`
  position: static;
`;

export const PeriodArrow = styled.button`
  position: absolute;
  left: ${({ $direction }) => ($direction === "left" ? "5px" : "115px")};
  top: 27px;

  width: 10px;
  height: 14px;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;

  &::before {
    content: "";
    position: absolute;
    top: 2px;
    left: ${({ $direction }) => ($direction === "left" ? "3px" : "1px")};
    width: 6px;
    height: 6px;
    border-top: 2px solid #ff751d;
    border-right: 2px solid #ff751d;
    transform: ${({ $direction }) =>
      $direction === "left" ? "rotate(-135deg)" : "rotate(45deg)"};
  }
`;

export const PeriodText = styled.div`
  position: absolute;
  left: 35px;
  top: 25px;
  width: 60px;

  color: #000000;
  font-family: "Roboto", sans-serif;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.28px;
  line-height: 16px;
  text-align: center;
`;

export const ReportSummary = styled.div`
  position: absolute;
  top: 100px;
  left: 50%;
  transform: translateX(-50%);

  width: 1060px;
  height: 50px;
  box-sizing: border-box;

  background: #ffffff;
  border-radius: 30px;
  box-shadow: 0px 10px 60px 0px #aab2c533;

  display: flex;
  align-items: center;
  justify-content: center;
`;

export const SummaryItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  flex: 1;

  &:first-child {
    transform: translateX(180px);
  }

  &:last-child {
    transform: translateX(-180px);
  }
`;

export const SummaryLabel = styled.span`
  color: #52555f;
  font:
    700 12px Roboto,
    sans-serif;
`;

export const SummaryValue = styled.span`
  color: ${({ $type }) => ($type === "income" ? "#407946" : "#eb1930")};
  font:
    900 12px Roboto,
    sans-serif;
`;

export const SummaryDivider = styled.div`
  width: 1px;
  height: 24px;
  background: #e7eaf2;
`;

export const ReportCategories = styled.div`
  position: relative;

  top: 80px;
  left: 0;

  width: 1060px;
  height: 358px;

  margin: 0 auto;
  box-sizing: border-box;

  background: #ffffff;
  border-radius: 30px;
  box-shadow: 0px 10px 60px 0px #aab2c533;
`;

export const SectionSwitcher = styled.div`
  position: absolute;
  top: 20px;
  left: 0;

  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
`;

export const SwitchArrow = styled.button`
  position: relative;
  width: 10px;
  height: 14px;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;

  &::before {
    content: "";
    position: absolute;
    top: 3px;
    left: ${({ $direction }) => ($direction === "left" ? "4px" : "0px")};
    width: 6px;
    height: 6px;
    border-top: 2px solid #ff751d;
    border-right: 2px solid #ff751d;
    transform: ${({ $direction }) =>
      $direction === "left" ? "rotate(-135deg)" : "rotate(45deg)"};
  }
`;

export const SwitchTitle = styled.span`
  color: #000000;
  font-family: "Roboto", sans-serif;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.28px;
`;

export const CategoryGrid = styled.div`
  position: absolute;
  top: 75px;
  left: 250px;
  width: 560px;
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  column-gap: 12px;
  row-gap: 30px;
`;

export const CategoryCard = styled.div`
  grid-column: span 1;
  min-width: 0;
  height: 105px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  text-align: center;
  cursor: pointer;

  &:nth-child(n + 7) {
    position: relative;
    left: -40px;
    top: 0;
  }

  &:nth-child(7) {
    grid-column-start: 2;
    transform: translateX(-10px);
  }
`;

export const CategoryAmount = styled.div`
  height: 16px;
  margin-bottom: 5px;

  color: #52555f;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.48px;
`;

export const CategoryIcon = styled.img`
  width: 42px;
  height: 42px;
  object-fit: contain;
  margin-bottom: 5px;
  filter: ${({ $active }) =>
    $active
      ? "brightness(0) saturate(100%) invert(55%) sepia(93%) saturate(1900%) hue-rotate(344deg) brightness(102%)"
      : "brightness(0)"};
`;

export const CategoryName = styled.div`
  max-width: 100%;
  color: #52555f;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.24px;
  text-transform: uppercase;
  text-align: center;
  color: ${({ $active }) => ($active ? "#FF751D" : "#52555f")};
`;

export const BackArrow = styled.span`
  display: inline-block;
  width: 18px;
  height: 12px;
  color: #ff751d;
  font-size: 18px;
  line-height: 12px;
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

export const ReportChart = styled.div`
  position: relative;
  top: 80px;
  width: 850px;
  max-width: 100%;
  height: 340px;
  margin: 24px auto 0;
  padding: 30px 40px 20px;
  box-sizing: border-box;

  background: #ffffff;
  border-radius: 30px;
  box-shadow: 0px 10px 60px 0px #aab2c533;
`;

export const ChartArea = styled.div`
  position: relative;
  width: 100%;
  height: 285px;
  overflow-x: auto;
  overflow-y: hidden;
`;

export const ChartGridLines = styled.div`
  position: absolute;
  inset: 0 0 0 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

export const ChartGridLine = styled.div`
  width: 100%;
  height: 1px;
  background: #e9edf5;
`;

export const ChartBars = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  height: 250px;
  min-width: 100%;
  display: flex;
  align-items: flex-end;
  gap: 12px;
`;

export const ChartBarItem = styled.div`
  position: relative;
  flex: 1;
  min-width: 45px;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: center;
`;

export const ChartAmount = styled.div`
  position: absolute;
  bottom: ${({ $height }) => $height + 7}px;
  left: 50%;
  transform: translateX(-50%);
  white-space: nowrap;

  color: #52555f;
  font-family: "Roboto", sans-serif;
  font-size: 11px;
  font-weight: 400;
`;

export const ChartBar = styled.div`
  width: 30px;
  height: ${({ $height }) => $height}px;
  min-height: 3px;
  background: ${({ $orange }) => ($orange ? "#FF751D" : "#FFD8BD")};
  border-radius: 9px 9px 0 0;
`;

export const ChartDescription = styled.div`
  position: absolute;
  top: calc(100% + 7px);
  left: 50%;
  transform: translateX(-50%);
  max-width: 75px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  color: #52555f;
  font-family: "Roboto", sans-serif;
  font-size: 10px;
  text-align: center;
`;
