export interface EMIResult {
  monthlyEMI: number;
  totalInterest: number;
  totalPayment: number;
}

export const calculateEMI = (
  principal: number,
  annualInterestRate: number,
  tenureYears: number
): EMIResult => {
  const months = tenureYears * 12;
  const monthlyRate = annualInterestRate / (12 * 100);

  let monthlyEMI: number;

  // Handle zero-interest loans
  if (monthlyRate === 0) {
    monthlyEMI = principal / months;
  } else {
    const factor = Math.pow(1 + monthlyRate, months);

    monthlyEMI =
      (principal * monthlyRate * factor) / (factor - 1);
  }

  const totalPayment = monthlyEMI * months;
  const totalInterest = totalPayment - principal;

  return {
    monthlyEMI,
    totalInterest,
    totalPayment,
  };
};
