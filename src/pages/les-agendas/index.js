
import React, { useState } from 'react';
import { Form, Modal } from 'antd';

import { Calendar, momentLocalizer, Views } from 'react-big-calendar'
import moment from 'moment';
import { Title2 } from '../../global-styles';
import 'react-big-calendar/lib/css/react-big-calendar.css';


import { 
    StyledFormItem, 
    HSpace, 
    UnderlineSelect, 
    FloatingLabelContainer, 
    FloatingLabel, 
    CalendarWrapper } from './style';
import { set } from 'date-fns';


const { Option } = UnderlineSelect;

const localizer = momentLocalizer(moment);
const allViews = Object.keys(Views).map((k) => Views[k]);

const eventsMock = [
  {
    title: 'Meeting',
    start: new Date(),
    end: new Date(new Date().getTime() + 60 * 60 * 1000),
    description: 'Réunion avec l’équipe médicale',
    salle: 'Salle 203',
    medecin: 'Dr. Dupont',
  },
];

export const LesAgendas = () => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [salleFormValue, setSalleFormValue] = useState(null);
    const [medecinFormValue, setMedecinFormValue] = useState(null);
    const [specialiteValue, setSpecialiteValue] = useState(null);


    const [form] = Form.useForm();

    const [view, setView] = useState(Views.DAY);

    // const [defaultDate, setDefaultDate] = useState(new Date());
    const [events, setEvents] = useState(eventsMock);
    const [selectedEvent, setSelectedEvent] = useState(null); // evento clicado
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleEventClick = (event) => {
        setSelectedEvent(event);
        setIsModalOpen(true);
    };

    const handleNavigate = (newDate, newView, action) => {
        setCurrentDate(newDate);
    };


    return (
        <>
            <div style={{width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
                <div>
                    <Title2>Filtrer par chambre, médecin ou spécialité</Title2>
                </div>
            </div>
            <div style={{ justifyContent: 'center', alignItems: 'center', marginLeft: '5%', marginRight: '5%'}}>
                <Form
                    form={form}
                    name="control-hooks"
                    style={{ justifyContent: 'center', alignItems: 'center'}}
                >
                    <div style={{ display: 'flex' }}>
                        <StyledFormItem 
                            style={{ width: '50%' }}
                            name="sexe" 
                            label=" " 
                            rules={[{ message: 'Le sexe est obligatoire' }] } 
                            colon={false} labelCol={{ span: 1 }}
                        >
                            <FloatingLabelContainer>
                                <FloatingLabel visible={!!salleFormValue}>La Salle</FloatingLabel>
                                <UnderlineSelect
                                    placeholder="La Salle"
                                    allowClear
                                    showSearch
                                    value={salleFormValue}
                                    onChange={(value) => {
                                    setSalleFormValue(value)
                                }}
                                    optionFilterProp="children"
                                    filterOption={(input, option) => (option?.children.toLowerCase().includes(input.toLowerCase()))}
                                >
                                    <Option value="M">U01</Option>
                                    <Option value="F">U02</Option>
                                    <Option value="O">Ne pas sélectionner</Option>
                                </UnderlineSelect>
                            </FloatingLabelContainer>
                        </StyledFormItem>

                        <HSpace />
                            
                        <StyledFormItem>
                            <FloatingLabelContainer>
                                <FloatingLabel visible={!!medecinFormValue}>Le Médecin</FloatingLabel>
                            <UnderlineSelect
                                placeholder="Le Médecin"
                                allowClear
                                showSearch
                                value={medecinFormValue}
                                onChange={(value) => {
                                    setMedecinFormValue(value)
                                }}
                                optionFilterProp="children"
                                filterOption={(input, option) => (option?.children.toLowerCase().includes(input.toLowerCase()))}
                            >
                                <Option value="M">Jean</Option>
                                <Option value="F">Marie</Option>
                                <Option value="O">Ne pas sélectionner</Option>
                            </UnderlineSelect>
                            </FloatingLabelContainer>
                        </StyledFormItem>

                        <HSpace />

                        <StyledFormItem>
                            <FloatingLabelContainer>
                                <FloatingLabel visible={!!specialiteValue}>La Spécialité</FloatingLabel>
                            <UnderlineSelect
                                placeholder="La Spécialité"
                                allowClear
                                showSearch
                                value={specialiteValue}
                                onChange={(value) => {
                                    setSpecialiteValue(value)
                                }}
                                optionFilterProp="children"
                                filterOption={(input, option) => (option?.children.toLowerCase().includes(input.toLowerCase()))}
                            >
                                <Option value="M">Chirurgie </Option>
                                <Option value="F">Médecine Générale</Option>
                                <Option value="O">Ne pas sélectionner</Option>
                            </UnderlineSelect>
                            </FloatingLabelContainer>
                        </StyledFormItem>
                    </div>
                </Form>
            </div>
            <div    style={{display: 'flex', justifyContent: 'center', marginBottom: '5%'}}>
                <CalendarWrapper view={view}>
                    <Calendar 
                        step={30} 
                        dayLayoutAlgorithm="no-overlap"
                        localizer={localizer}
                        events={events}
                        onSelectSlot={(slotInfo) => {
                            console.log(slotInfo);
                        }}
                        view={view}
                        views={allViews}
                        backgroundEvents={[]}
                        // date={defaultDate}
                        startAccessor="start"
                        onView={(view) => setView(view)}
                        endAccessor="end"
                        onSelectEvent={handleEventClick}
                        onDoubleClickEvent={(event) => {
                            console.log(event);
                        }}
                        onNavigate={handleNavigate}
                        date={currentDate}
                    />

                    <Modal
                        title="Détails de l'événement"
                        open={isModalOpen}
                        onCancel={() => setIsModalOpen(false)}
                        footer={null}
                        centered
                    >
                        {selectedEvent && (
                        <div>
                            <p><strong>Titre:</strong> {selectedEvent.title}</p>
                            <p><strong>Salle:</strong> {selectedEvent.salle}</p>
                            <p><strong>Médecin:</strong> {selectedEvent.medecin}</p>
                            <p><strong>Description:</strong> {selectedEvent.description}</p>
                            <p>
                            <strong>Début:</strong>{' '}
                            {moment(selectedEvent.start).format('DD/MM/YYYY HH:mm')}
                            </p>
                            <p>
                            <strong>Fin:</strong>{' '}
                            {moment(selectedEvent.end).format('DD/MM/YYYY HH:mm')}
                            </p>
                        </div>
                        )}
                    </Modal>
                </CalendarWrapper>
            </div>
        </>
    );
};
