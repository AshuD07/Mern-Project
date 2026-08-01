import { useCallback, useReducer } from "react";

const formReducer = (state, action) => {
  switch (action.type) {
    case 'INPUT_CHANGE': {
      let formIsValid = true;
      for(const inputId in state.inputs) {

        if(!state.inputs[inputId]) {
          continue;
        }

        if(inputId === action.inputId) {
          formIsValid = formIsValid && action.isValid;
        } else {
          formIsValid = formIsValid && state.inputs[inputId].isValid;
        }
      }
      return {
        ...state,
        inputs: {
          ...state.inputs,
          [action.inputId]: {value:action.value, isValid: action.isValid}
        },
        isValid: formIsValid
      };
    }

    case 'SET_DATA':
        return{
          inputs: action.inputs,
          isValid: action.formIsValid
        }


      default:
        return state;
  }
}

// basically agar laymen language m baat kare toh upar ka code yeh batata h ki jab bhi koi input change hoga toh uske corresponding input ki value aur validity ko update karna hai aur saath hi form ki overall validity ko bhi update karna hai.
// for ex, agat maine title input mein 'hello' likha toh title input ki value 'hello' ho jayegi aur agar title input valid hai toh form ki overall validity bhi true ho jayegi. Agar maine description input mein 'hi' likha toh description input ki value 'hi' ho jayegi aur agar description input valid nahi hai toh form ki overall validity false ho jayegi.


export const useForm = (initialInputs, initialFormValidity) => {
    const [formState, dispatch] = useReducer(formReducer, {
  inputs: initialInputs,
  isValid: initialFormValidity
 });

 const InputHandler = useCallback((id, value, isValid) => {  //when is callback used? useCallback is used to store a function
    dispatch({
      type: 'INPUT_CHANGE',
      value: value,
      isValid: isValid,  //this block of code is responsible for dispatching the action to the formReducer function, it takes three parameters, id, value and isValid, which are passed from the Input component when the input changes. The dispatch function sends an action object to the formReducer function, which then updates the form state based on the action type and payload.
      inputId: id
    });
  }, []);  //basically output se imagine kare to InputHandler function ko jab bhi call kiya jayega, to usme se id, value aur isValid parameters pass honge, jo ki Input component se aayenge jab input change hoga. 
  // Ye function dispatch karega ek action object ko formReducer function ko, jisme type hoga 'INPUT_CHANGE', value hoga input ka current value, isValid hoga input ki current validity aur inputId hoga input ka id. FormReducer function phir is action ke basis pe form state ko update karega.

  const setFormData = useCallback((inputData, formValidity) => {
    dispatch({
      type: 'SET_DATA',
      inputs: inputData,
      formIsValid: formValidity
    });
  }, []);

  return [formState, InputHandler, setFormData];
};
