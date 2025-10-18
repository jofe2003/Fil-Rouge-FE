import { useEffect, useState } from 'react';
import { FormComponent } from '../../components/Form';
import { Container, FormContainer, VSpace, PrimaryButton, ModalFooter } from './styles';
import { StickyHeadTable } from '../../components/Table/index.js';
import { Title2, Text } from '../../global-styles';
import { CalendarComponent } from '../../components/Calendar/index.js';
import { Modal, Button } from 'antd';
import dayjs from 'dayjs';

export function PlanifierEnPatient() {
  const [formData, setFormData] = useState({});

  const [estimations, setEstimations] = useState({});

  const [showEstimations, setShowEstimations] = useState(false);

  const [estimationsSelected, setEstimationsSelected] = useState(null);

  const [isModalOpen, setIsModalOpen] = useState(false);


  async function createRDV(){

    if(!estimationsSelected || !formData.nom) 
      return;

    const patient = {
      nom: formData.nom,
      prenom: formData.prenom,
      sexe: formData.sexe,
      date_naissance: formData.date_naissance,
      telephone: formData.telephone,
      email: formData.email,
      num_securite_sociale: formData.num_securite_sociale,
      diagnostic_principal: formData.diagnostic_principal,
    }

    const body = {
      doctor: estimationsSelected.chirurgien_id,
      patient: patient,
      unite_medicale: estimationsSelected.salle_id,
      date_debut: estimationsSelected.start,  // "2025-10-13T09:30"
      date_fin: estimationsSelected.end,      // "2025-10-13T10:15"
    }

    console.log('o body é: ')
    console.log(JSON.stringify(body));

    const response = await fetch('http://127.0.0.1:8000/api/rdvs/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });

      if(!response.ok){
        alert(response.statusText || "Une erreur est survenue lors de la création du rendez-vous.");
        return;
      }

      alert("Rendez-vous créé avec succès!");


    return
  }

  useEffect(() => {
    const getEstimations = async () => {

    const hasUndefined = Object.entries(formData).some(([key, value]) => {
      if (value === undefined || value === null) return true;
      
      // Campos de string
      if (typeof value === 'string') return value.trim() === '';
      
      // Campos de Dayjs (como date_naissance)
      if (dayjs.isDayjs(value) && !value.isValid()) return true;

      return false;
    });

    if(hasUndefined) {
      return;
    }

    const response = await fetch('http://127.0.0.1:8000/api/ia/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    setShowEstimations(response.ok);

    if(!response.ok){
      return;
    }

    const data = await response.json();

    setEstimations(data);
  };

    if (Object.keys(formData).length > 0) {
      getEstimations();
    }

  }, [formData]);

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '90vh'}}>
        <Container>
          <FormContainer>
            <FormComponent setValue={(value) => {setEstimationsSelected(null); setFormData(value)}} />
          </FormContainer>
        </Container>

        <Container>
          <FormContainer>
            {showEstimations && (
              <>
                <Title2>Estimations</Title2>
                <VSpace />
                <div style={{display: 'flex', flexDirection: 'row', alignItems: 'flex-start'}}>
                <Text style={{ width: '50%' }}> La spécialité du chirurgien: {estimations.specialiteChirurgien}</Text>
                <Text style={{ width: '50%' }}> La durée d’intervention: {estimations.dureeIntervention}</Text>
                </div>
                <VSpace />
                <Text> La durée de sejour: {estimations.dureeSejour}</Text>
                <VSpace />
                <Title2>Horaires recommandés</Title2>
                <StickyHeadTable data={estimations.rdvs_estime} show={estimations.length > 0} setEstimationsSelected={setEstimationsSelected} />
              </>
            )}
          </FormContainer>
        </Container>
    </div>

    {estimationsSelected && (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', marginBottom: '40px' }}>
        <CalendarComponent 
          currentEvent={[
            {
              title: estimationsSelected.title, 
              start: new Date(estimationsSelected.start), 
              end: new Date(estimationsSelected.end),
              urgence: estimationsSelected.urgence
            }
          ]}
          rdvs={[...estimations.rdvs.map(rdv => (
          {
            title: `${rdv.chirurgien_name} (${rdv.salle_name})`,
            start: new Date(rdv.start),
            end: new Date(rdv.end),
            urgence: rdv.urgence
          }))]}
          // defaultDate={defaultDate}
        />
      <div style={{ height: '100px', width: '100%',  marginTop: '40px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <PrimaryButton onClick={() => setIsModalOpen(true)}>
          Confirmer le rendez-vous
        </PrimaryButton>

        <Modal
          title="Certitude?"
          open={isModalOpen}
          footer={null}
          onCancel={() => setIsModalOpen(false)}
          style={{ textAlign: 'center' }}
          centered
        >
          <ModalFooter>
            <Button onClick={() => setIsModalOpen(false)}>Annuler</Button>
            <Button type="primary" 
              onClick={async () => {
                setIsModalOpen(false)
                await createRDV()
                }}>
              Confirmer
            </Button>
          </ModalFooter>
        </Modal>

      </div>
    </div>
  )}
    </>
  );
}