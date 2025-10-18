import { FormComponent } from "../Form";
import { Container, FormContainer } from "./styles.js";

export const Teste = () => {
  return (
    <Container>
    <FormContainer >
      <div style={{margin: '10%'}} >
      <FormComponent />
      </div>
      
    </FormContainer>

    <FormContainer> </FormContainer>
    {/* <div style={{width: '80%', justifyContent: 'center', alignItems: 'center', marginLeft: '10%'}}>
      
    </div> */}
    </Container>
    );
}