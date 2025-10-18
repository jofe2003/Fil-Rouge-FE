import { Button, Form } from 'antd';

import { StyledFormItem, HSpace, VSpace, UnderlineInput, UnderlineSelect } from './styles';

import { ButtonSecundary } from '../../global-styles';

import { Title1, Title2 } from '../../global-styles';

import { DateComponent } from '../DatePicker/index.js';

const { Option } = UnderlineSelect;

export const FormComponent = ({setValue}) => {
  const [form] = Form.useForm();

  return (
    <>
    <Title1>Planifier en patient</Title1>
      <Form
        form={form}
        name="control-hooks"
        style={{ justifyContent: 'center', alignItems: 'center'}}
      >
          <Title2>Informations personnelles</Title2>
    
          <div style={{ display: 'flex', marginTop: '2%'}}>
              <StyledFormItem 
                name="nom" 
                label=" " 
                rules={[{ required: true, message: 'Nom est obligatoire' }]} 
                colon={false} 
                labelCol={{ span: 1 }}
              >
                  <UnderlineInput placeholder='Nom' />
              </StyledFormItem>

              <HSpace />

              <StyledFormItem name="prenom" label=" " rules={[{ required: true, message: 'Prénom est obligatoire' }]} colon={false} labelCol={{ span: 1 }}>
                  <UnderlineInput placeholder='Prénom'/>
              </StyledFormItem>
          </div>

          <VSpace />

          <div style={{ display: 'flex'}}>
              <StyledFormItem 
                name="telephone" 
                label=" " 
                rules={[{ required: true, message: 'Teléphone est obligatoire' }]} 
                colon={false} 
                labelCol={{ span: 1 }}
              >
                  <UnderlineInput placeholder='Teléphone'/>
              </StyledFormItem>

              <HSpace />

              <StyledFormItem 
                name="email" label=" " 
                rules={[{ required: true, message: 'E-mail est obligatoire' }, { type: 'email', message: 'E-mail invalide' }]} 
                colon={false} 
                labelCol={{ span: 1 }}
              >
                  <UnderlineInput placeholder='E-mail'/>
              </StyledFormItem>
          </div>

          <VSpace />

          <div style={{ display: 'flex' }}>
            <StyledFormItem 
              style={{ width: '50%' }}
              name="sexe" 
              label=" " 
              rules={[{ required: true, message: 'Le sexe est obligatoire' }] } 
              colon={false} labelCol={{ span: 1 }}
            >
                <UnderlineSelect
                    placeholder="Le sexe"
                    allowClear
                >
                    <Option value="M">Homme</Option>
                    <Option value="F">Femme</Option>
                    <Option value="O">Autre</Option>
                </UnderlineSelect>
            </StyledFormItem>

            <HSpace />

            <StyledFormItem 
                style={{ width: '50%' }}
                name="date_naissance" label=" " 
                rules={[{ required: true, message: "La date de naissance est obligatoire" }]} 
                colon={false} 
                labelCol={{ span: 1 }}
              >
                <DateComponent />
            </StyledFormItem>

          </div>

          <VSpace />

          <div style={{ display: 'flex' }}>
            <StyledFormItem 
                style={{ width: '50%' }}
                name="num_securite_sociale" label=" " 
                rules={[{ required: true, message: "Le numéro de sécurité sociale est obligatoire" }, { message: "Le numéro de sécurité sociale doit être un nombre" }]} 
                colon={false} 
                labelCol={{ span: 1 }}
              >
                  <UnderlineInput placeholder="Le numéro de sécurité sociale" />
              </StyledFormItem>    

              <HSpace />
            

          </div>

          <Title2>  
            Informations spécifiques
          </Title2>

          <div style={{ display: 'flex' }}>
              <StyledFormItem 
                name="diagnostic_principal" 
                label=" " 
                rules={[{ required: true, message: 'Le diagnostic principal est obligatoire' }]} 
                colon={false} 
                labelCol={{ span: 1 }}
              >
                  <UnderlineInput placeholder='Le diagnostic principal'/>
              </StyledFormItem>

              <HSpace />

              <StyledFormItem 
                name="ccam" 
                label=" " 
                rules={[{ required: true, message: "L'acte codé en CCAM est obligatoire" }]} 
                colon={false} 
                labelCol={{ span: 1 }}
              >
                  <UnderlineInput placeholder="L'acte codé en CCAM"/>
              </StyledFormItem>
          </div>

          <div style={{ display: 'flex' }}>
            <StyledFormItem 
              style={{ width: '50%' }}
              name="urgence" 
              label=" " 
              rules={[{ required: true, message: "L'urgence est obligatoire" }] } 
              colon={false} labelCol={{ span: 1 }}
            >
                <UnderlineSelect
                    placeholder="Lurgence"
                    allowClear
                >
                    <Option value={true}>Urgence</Option>
                    <Option value={false}>Non urgence</Option>
                </UnderlineSelect>
            </StyledFormItem>
            </div>
        
          <VSpace />
          <VSpace />

        <ButtonSecundary 
          type="primary" 
          htmlType="submit" 
          onClick={() => {
            const values = form.getFieldsValue();
            if(values.date_naissance) {
              values.date_naissance = values.date_naissance.format('YYYY-MM-DD');
            }
            setValue(values);
          }}
        >
          Calculer le calendrier
        </ButtonSecundary>
      </Form>
    </>
  );
};