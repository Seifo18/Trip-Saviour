import React from 'react';
import Intro from './LandingPage/Intro';
import HistoricalGuest from './LandingPage/HistoricalGuest';
import ActivitiesGuest from './LandingPage/ActivitiesGuest';

function LandingPage(){
    return (
        <div className='LandingPage'>
            <Intro  />
            <ActivitiesGuest /> 
            <HistoricalGuest />   
        </div>
    );
}
export default LandingPage;