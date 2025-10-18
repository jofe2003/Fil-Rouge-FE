import React, { useEffect, useState} from 'react';
import { Calendar, momentLocalizer, Views } from 'react-big-calendar';
import moment from 'moment';
import { CalendarWrapper } from './styles';

import 'react-big-calendar/lib/css/react-big-calendar.css';

const localizer = momentLocalizer(moment);

let allViews = Object.keys(Views).map((k) => Views[k])

export const CalendarComponent = ({currentEvent, rdvs}) => {
  const [view, setView] = useState(Views.DAY);
  const [scrollToTime, setScrollToTime] = useState(new Date());
  const [defaultDate, setDefaultDate] = useState(new Date());

  useEffect(() => {
    if (currentEvent.length > 0) {
      setScrollToTime(new Date(currentEvent[0].start));
      setDefaultDate(new Date(currentEvent[0].start));
    }

  }, [currentEvent]);

  return ( 
  <CalendarWrapper >
    <Calendar
      step={30} 
      dayLayoutAlgorithm="no-overlap"
      localizer={localizer}
      events={[...currentEvent, ...rdvs]}
      // events={currentEvent}
      view={view}
      views={allViews}
      backgroundEvents={rdvs}
      date={defaultDate}
      startAccessor="start"
      scrollToTime={currentEvent.length > 0 ? scrollToTime : new Date()}
      onView={(view) => setView(view)}
      endAccessor="end"
      showMultiDayTimes
      eventPropGetter={(event) => (
        {
          style: {
            backgroundColor: event.urgence === "True" ? '#e74c3c' : '#444dfdff',
          },
        }
      )}

    />
  </CalendarWrapper>
);
}