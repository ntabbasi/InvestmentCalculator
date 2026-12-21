import { useState } from 'react';

export default function updateTable(){
    const [initialInvestment, setInitialInvestment] = useState(10000);
    const [annualInvestment, setAnnualInvestment] = useState(300);
    const [expectedReturn, setExpectedReturn] = useState(5.5);
    const [duration, setDuration] = useState(12);

    function handleInitialInvestment(event){
        setInitialInvestment(Number(event.target.value));
        console.log("Initial Investment", Number(event.target.value));
    }
    function handleAnnualInvestment(event){
        setAnnualInvestment(Number(event.target.value));
        console.log("Annual Investment", Number(event.target.value));
    }
    function handleExpectedReturn(event){
        setExpectedReturn(Number(event.target.value));
        console.log("Expected Result", Number(event.target.value));
    }
    function handleDuration(event){
        setDuration(Number(event.target.value));
        console.log("Duration", Number(event.target.value));
    }
    return{
        initialInvestment,
        handleInitialInvestment,
        annualInvestment,
        handleAnnualInvestment,
        expectedReturn,
        handleExpectedReturn,
        duration,
        handleDuration
    };
}