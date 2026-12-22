export default function calculate(
    initialInvestment, annualInvestment,
    expectedReturn, duration ){
        let investmentValue = initialInvestment;
        let yearlyInterest = 0;
        let totalInterest = 0;
        let investedCapital = initialInvestment;
        let results = [];
        
        for (let year = 1; year <= duration; year++) {
            yearlyInterest = investmentValue * (expectedReturn / 100);
            investmentValue += yearlyInterest + annualInvestment;
            totalInterest += yearlyInterest;
            investedCapital += annualInvestment;

            results = [...results, {
                year,
                investmentValue, 
                yearlyInterest, 
                totalInterest, 
                investedCapital
            }];
        }
        return results;
    }