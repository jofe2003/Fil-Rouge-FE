import React, { useEffect, useState } from 'react';
import { Button, Modal } from 'antd';
import { Calendar, momentLocalizer, Views } from 'react-big-calendar';
import moment from 'moment';
import { ButtonSecundary } from '../../global-styles';
import { CalendarWrapper } from './style';
import { v4 as uuidv4 } from 'uuid';
import { Title2 } from '../../global-styles';

const localizer = momentLocalizer(moment);
const allViews = Object.keys(Views).map((k) => Views[k]);

export const MonAgenda = () => {
    const [ApiEvents, setApiEvents] = useState([]);
    const [apiEventsRemoved, setApiEventsRemoved] = useState([]);
    const [events, setEvents] = useState([]);
    const [view, setView] = useState(Views.DAY);
    const [defaultDate, setDefaultDate] = useState(new Date());
    const [selectedSlot, setSelectedSlot] = useState(null);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    useEffect(() => {
        // Fetch API events
        const fetchApiEvents = async () => {
            try {
                const body = {
                    staff_id: 1, // Replace with actual doctor ID
                };

                const response = await fetch('/api/events', {
                    method: 'GET',
                    headers: {
                    'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(body),
                });

                if(!response.ok) {
                    return;
                }

                const data = await response.json();

                const apiEvents = data.map(event => {
                    return {
                        title: event.title,
                        start: new Date(event.start),
                        end: new Date(event.end),
                        id: event.id,
                    };
                });

                setApiEvents(apiEvents);

                setEvents([...events, ...apiEvents]);
            }
            catch (error) {
                console.error("Error fetching events:", error);
            }
        };

        fetchApiEvents();

    }, []);

    async function saveEvents(){
        // Save events to backend
        // remove do backend
        for(const event of apiEventsRemoved){
            try {
                const response = await fetch(`/api/events/${event.id}`, {
                    method: 'DELETE',
                });

                if (!response.ok) {
                    throw new Error("Failed to delete event");
                }
            } catch (error) {
                console.error("Error deleting event:", error);
            }
        }

        // adiciona novos eventos
        const newEvents = events.filter(event => !ApiEvents.some(apiEvent => apiEvent.id === event.id));

        for(const event of newEvents){
            if(!ApiEvents.some(apiEvent => apiEvent.id === event.id)){
                try {
                    const body = {
                        staff_id: 1, // Replace with actual doctor ID
                    };

                    const response = await fetch('/api/events', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify(body),
                    });

                    if (!response.ok) {
                        throw new Error("Failed to create event");
                    }

                } catch (error) {
                    console.error("Error creating event:", error);
                }
            }
        }
    }

    const handleCreate = () => {
        if(!selectedSlot) return;
        setEvents([...events, {
            title: 'Disponible',
            start: selectedSlot.start,
            end: selectedSlot.end,
            id: uuidv4(),
        }]);
        setIsCreateModalOpen(false);
        setSelectedSlot(null);
    };

    const handleDelete = () => {
        if(!selectedSlot) return;

        if (ApiEvents.some(event => event.id === selectedSlot.id)) { // é da api
            setApiEventsRemoved([...apiEventsRemoved, selectedSlot]);
        }

        setEvents(events.filter(event => event.id !== selectedSlot.id));

        setIsDeleteModalOpen(false);
        setSelectedSlot(null);
    };

    return (
        <>
            <div style={{width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
                <Title2>Mon agenda</Title2>
            </div>
            <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                
                <CalendarWrapper>
                    <Calendar
                        step={30} 
                        dayLayoutAlgorithm="no-overlap"
                        localizer={localizer}
                        events={events}
                        selectable
                        onSelectSlot={(slotInfo) => {
                            setSelectedSlot(slotInfo);
                            setIsCreateModalOpen(true);
                            }}
                        view={view}
                        views={allViews}
                        backgroundEvents={[]}
                        date={defaultDate}
                        startAccessor="start"
                        //   scrollToTime={[]}
                        onView={(view) => setView(view)}
                        endAccessor="end"
                        //   showMultiDayTimes
                        onDoubleClickEvent={(event) => {
                            setSelectedSlot(event); 
                            setIsDeleteModalOpen(true);
                        }}
                    />
                </CalendarWrapper>
            </div>

                <div style={{display: 'flex', justifyContent: 'center'}}>
                    <div style={{ 
                        width: '30%',
                        marginTop: '1%',
                    }}>
                        <ButtonSecundary
                            type="primary" 
                            htmlType="submit" 
                            onClick={saveEvents}>
                            Disponibilité des mises à jour
                        </ButtonSecundary>
                    </div>
                </div>

            <Modal
                title="Adicionar disponibilidade"
                open={isCreateModalOpen}
                onOk={handleCreate}
                onCancel={() => setIsCreateModalOpen(false)}
            >
                Créer une disponibilité de
                <b>{moment(selectedSlot?.start).format("DD/MM HH:mm")}</b> jusqu'à{" "}
                <b>{moment(selectedSlot?.end).format("DD/MM HH:mm")}</b>?
            </Modal>

            <Modal
                title="Supprimer la disponibilité"
                open={isDeleteModalOpen}
                onOk={handleDelete}
                onCancel={() => setIsDeleteModalOpen(false)}
            >
                Supprimer la disponibilité de
                <b>{moment(selectedSlot?.start).format("DD/MM HH:mm")}</b> jusqu'à{" "}
                <b>{moment(selectedSlot?.end).format("DD/MM HH:mm")}</b>?
            </Modal>
        </>
    );
};