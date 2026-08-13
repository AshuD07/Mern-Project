import React, {useEffect, useState, useContext } from 'react';
import { useParams, useHistory } from 'react-router-dom';
import Input from '../../shared/components/FormElements/Input';
import { VALIDATOR_MINLENGTH, VALIDATOR_REQUIRE } from '../../shared/util/validators';

import Button from '../../shared/components/FormElements/Button';
import './PlaceForm.css';
import { useForm } from '../../shared/Hooks/form-hook';
import { useHttpClient } from '../../shared/Hooks/http-hook';
import LoadingSpinner from '../../shared/components/UIElements/LoadingSpinner';
import ErrorModal from '../../shared/components/UIElements/ErrorModal';
import { AuthContext } from '../../shared/Context/auth-context';
//useParams hook is used to access the dynamic parameters in the URL. In this case, we are using it to get the placeId from the URL.
//ex in real world, if we have a route like /places/:placeId, we can use useParams to get the placeId value from the URL. For example, if the URL is /places/123, useParams will return an object with { placeId: '123' }.


const UpdatePlace = () => {
    const auth = useContext(AuthContext);
    const { isLoading, error, sendRequest, clearError} = useHttpClient();
    const [loadedPlace, setLoadedPlace] = useState();
    const placeId = useParams().placeId;  //in app.js we have defined the route as /places/:placeId, so we can access the placeId using useParams hook.
    const history = useHistory();

    const[fromState, InputHandler, setFormData] = useForm({
        title: {
            value: '',
            isValid: false
        },
        
        description: {
            value: '',
            isValid: false
        }
    }, false);
    
    useEffect(() =>{
        const fetchPlace = async () =>{
            try {
                const responseData = await sendRequest(`${import.meta.env.VITE_BACKEND_URL}/places/${placeId}`);
                setLoadedPlace(responseData.place);
                setFormData({
                title: {
                    value: responseData.place.title,
                    isValid: true
                },
                
                description: {
                    value: responseData.place.description ,
                    isValid: true
                }
            }, true)
            } catch (err) {
                console.log(err)
            }
        };
        fetchPlace();
    }, [sendRequest, placeId, setFormData]);

    const placeUpadateSubmitHandler = async event => {
        event.preventDefault();
        try{
            await sendRequest(`${import.meta.env.VITE_BACKEND_URL}/places/${placeId}`, 'PATCH', JSON.stringify({
                title: fromState.inputs.title.value,
                description: fromState.inputs.description.value
        }),
        {
            'Content-Type': 'application/json',
            Authorization: 'Bearer ' + auth.token
        });
        history.push('/' + auth.userId + '/places');  //takes you back to your places page.
        } catch(err) {
            console.log(err);
        }
    }

    if (isLoading){
        return (
         <div className='center'> 
         <LoadingSpinner />
         </div>
        )
    }
    
    if (!loadedPlace && error) {
        return (
         <div className='center'> 
         <h2>Could not find place!</h2>
         </div>
        )
    }


  return (
    <React.Fragment>
    <ErrorModal error={error} onClear={clearError} />

    {!isLoading && loadedPlace && 
        <form className='place-form' onSubmit={placeUpadateSubmitHandler}>
    <Input id= "title" 
    element="input" 
    type="text" 
    label="Title" 
    validators = {[VALIDATOR_REQUIRE()]}
    errorText="Please enter a valid title."
    onInput={InputHandler}
    value={loadedPlace.title} 
    valid={true} 
     />  

     <Input 
    id= "description" 
    element="text" 
    label="Description" 
    validators = {[VALIDATOR_MINLENGTH(5)]}
    errorText="Please enter a valid description (min. 5 charac)."
    onInput={InputHandler}
    value={loadedPlace.description} 
    valid={true}
     />  

     <Button type="submit" disabled={!fromState.isValid}>
        UPDATE PLACE
     </Button>

  </form> }
  </React.Fragment>
  )  
}


export default UpdatePlace;