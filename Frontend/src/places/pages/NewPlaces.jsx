import React, { useContext } from 'react'
import { useHistory } from 'react-router-dom';

import Input from '../../shared/components/FormElements/Input';
import './PlaceForm.css'
import { VALIDATOR_MINLENGTH, VALIDATOR_REQUIRE } from '../../shared/util/validators';
import Button from '../../shared/components/FormElements/Button';
import { useForm } from '../../shared/Hooks/form-hook';
import { geocodeAddress } from '../../shared/util/geocoding';
import { useHttpClient } from '../../shared/Hooks/http-hook';
import { AuthContext } from '../../shared/Context/auth-context';
import ErrorModal from '../../shared/components/UIElements/ErrorModal';
import LoadingSpinner from '../../shared/components/UIElements/LoadingSpinner';
import ImageUpload from '../../shared/components/FormElements/ImageUpload';

// ready made forms available on formik website, we can use them to create forms in our application.



const NewPlaces = () => {   //title,description,address is initialInputs and isValid is initialFormValidity, these are the initial state of the form, we can change them later using the useForm hook.
 const auth = useContext(AuthContext);
 const { isLoading, error, sendRequest, clearError } = useHttpClient();
 const [formState, InputHandler] = useForm(
  {
    title: {
      value: '',
      isValid: false
    },
   
    description: {
      value: '',
      isValid: false
    },

    address: {
      value: '',
      isValid: false
    },
    image:{
    value: null,
    isValid: false
    }
  },
  false
);

  const history = useHistory();

  const placeSubmitHandler = async event => {
    event.preventDefault();
    try{
      const coordinates = await geocodeAddress(formState.inputs.address.value);
      const formData = new FormData();
      formData.append('title', formState.inputs.title.value);
      formData.append('description', formState.inputs.description.value);
      formData.append('address', formState.inputs.address.value);
      formData.append('location', JSON.stringify(coordinates));
      formData.append('creator', auth.userId);
      formData.append('image', formState.inputs.image.value);
      
      await sendRequest('http://localhost:5000/api/places', 'POST', formData, {
        Authorization: 'Bearer ' + auth.token
      });
      history.push('/');
    } catch (err) {
      console.log(err);
    }
  };


  return (
    <React.Fragment>
      <ErrorModal error={error} onClear={clearError} />
  <form className="place-form" onSubmit={placeSubmitHandler}>
      {isLoading && <LoadingSpinner asOverlay />}
    <Input 
    id="title"
    element="input" 
    type="text" 
    label="Title" 
    validators={[VALIDATOR_REQUIRE()]} 
    errorText="please enter a valid title."
    onInput = {InputHandler}
    />
    <Input 
    id="description"
    element="input" 
    type="text" 
    label="Description" 
    validators={[VALIDATOR_MINLENGTH(5)]} 
    errorText="please enter a valid title(at least 5 characters)."
    onInput = {InputHandler}
    />
    <Input 
    id="address"
    element="input" 
    label="Address" 
    validators={[VALIDATOR_REQUIRE()]} 
    errorText="please enter a valid address."
    onInput = {InputHandler}
    />

    <ImageUpload id="image" onInput={InputHandler} errorText="Please provide an Image."/>

    <Button type="submit" disabled={!formState.isValid}>
            ADD PLACE
    </Button>
  </form>
  </React.Fragment>
  )
};

export default NewPlaces