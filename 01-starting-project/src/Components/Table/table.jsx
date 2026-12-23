import updateTable from '../Calculations/updateTable';
import './table.css';
import Results from '../Results/results.jsx';

export default function(){

  const{
    initialInvestment,
    handleInitialInvestment,
    annualInvestment,
    handleAnnualInvestment,
    expectedReturn,
    handleExpectedReturn,
    duration,
    handleDuration,
    results
  } = updateTable();

let output;
if (duration < 1 ){
  output = <p>Invalid duration</p>
}
else{
  output = <Results results = {results} />
}

    return(
    <>
    <div className='investTable'>
      <div className='top'>
        <div>
          <label>INITIAL INVESTMENT</label>
          <br/>
          <input type="number" value={initialInvestment} onChange={handleInitialInvestment} />
        </div>

        <div>
          <label>ANNUAL INVESTMENT</label>
          <br/>
          <input type="number" value={annualInvestment} onChange={handleAnnualInvestment} />
        </div>
      </div>
      

      <div className='bottom'>
        <div>
          <label>EXPECTED RETURN</label>
          <br/>
          <input type="number" value={expectedReturn} onChange={handleExpectedReturn} />
        </div>

        <div>
          <label>DURATION</label>
          <br/>
          <input type="number" value={duration} onChange={handleDuration} />
        </div>
      </div>
    </div>

    {output}
    </>
    );
}