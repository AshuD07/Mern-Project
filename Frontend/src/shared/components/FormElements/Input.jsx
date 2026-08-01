import React, { useReducer, useEffect } from "react";
// useReducer is a hook that is used to manage the state of a component, it is an alternative to useState hook,
//  it is used when we have complex state logic that involves multiple sub-values or when the next state depends on the previous one.
import './Input.css'
import { validate } from "../../util/validators";

// Helper function to get initial valid state
const getInitialValidState = (value, validators) => {
  if (!validators || validators.length === 0) {
    return false;
  }
  return validate(value || '', validators);
};

// what's differrence between <input><input /> and <input />

// the below code karrta hai ki jab bhi hum input field me kuch type karenge, to uska value state me store ho jayega, aur uske sath hi uski validity bhi check karenge,
//  ki kya user ne valid input diya hai ya nahi, agar valid input diya hai to isValid ko true kar denge,    
//  aur agar invalid input diya hai to isValid ko false kar denge.
// ex : agar user ne title field me kuch type kiya hai, to uska value state me store ho jayega, aur uski validity bhi check karenge,
//  ki kya user ne title field me kuch type kiya hai ya nahi, agar user ne title field me kuch type kiya hai to isValid ko true kar denge, 
//  aur agar user ne title field me kuch type nahi kiya hai to isValid ko false kar denge.
const inputReducer = (state, action) => {
    switch (action.type) {
        case 'CHANGE':
         return {
            ...state,  //copies the old data so we don't lose the og data (... is spread operator)
            value : action.val,  // this is the new value that we want to update in the state, it is coming from the changeHandler function that we will create later.
            isValid: validate(action.val, action.validators) //yeh karta yeh ha ki jab bhi user input field me kuch type karega, to uska value state me store ho jayega, aur uski validity bhi check karenge,
            //  ki kya user ne valid input diya hai ya nahi, agar valid input diya hai to isValid ko true kar denge, aur agar invalid input diya hai to isValid ko false kar denge.
         };
         case 'TOUCH': {
            return {
                ...state,
                isTouched: true
            }
         }

        default:
            return state;
    }
}

const Input = props => {
    const [inputState, dispatch] = useReducer(inputReducer, {
        value: props.value || '', 
        isValid: getInitialValidState(props.value, props.validators), 
        isTouched: false
    }) // this is the initial state of the input field, it is an object that has three properties, value, isValid and isTouched,
    // value is the value of the input field, it is initially set to an empty string or the value passed as a prop,
    // isValid is now properly initialized by validating the value against validators,
    // isTouched is initially set to false - the field hasn't been touched yet


    const { id, onInput } = props;
    const { value, isValid } = inputState;

    useEffect(() => {
        onInput(id, value, isValid)
    }, [id, value, isValid, onInput]);


    const changeHandler = event => {
        dispatch({type: 'CHANGE', val: event.target.value,
            validators: props.validators // yeh validators prop me jo value hai, wo action object me pass karenge, jisse hum inputReducer function me use karenge, jisse hum input field ki validity check karenge.
        }) //yaha yeh hua ki jab bhi user input field me kuch type karega, to changeHandler function call hoga, 
        // aur usme dispatch function call hoga, jisme hum action object pass karenge, 
        // jisme type property 'CHANGE' hogi, aur val property me user ke dwara type kiya gaya value hoga, jo event.target.value se milta hai.
    };

    const touchHandler = () => {
        dispatch({
            type: 'TOUCH'
        })
    }

const element = props.element === 'input' ? (
    <input 
    id={props.id} 
    type={props.type} 
    placeholder={props.placeholder} 
    onChange={changeHandler}
    onBlur={touchHandler}
    value={inputState.value} />  // yaha yeh hua ki agar props.element ki value 'input' hai, to element variable me ek input element store hoga, jisme id, type, placeholder, onChange aur value properties hongi,

) : (

    <textarea 
    id={props.id} 
    rows={props.rows || 3} 
    onChange={changeHandler}
    onBlur={touchHandler}
    value={inputState.value} />
)

// '?' means 'if' in the above code, so if the element prop is equal to 'input', then it will render an input element,
// ':' means 'else' in the above code, so if the element prop is not equal to 'input', then it will render a textarea element.

// the above code is checking if the element prop is equal to 'input', then it will render an input element,
//  otherwise it will render a textarea element.
// a textarea element is something that is used to get multi-line input from the user, 
// for example, if we want to get the description of a place from the user,
//  then we can use a textarea element to get the input from the user.

    return (
    <div className={`form-control ${!inputState.isValid && inputState.isTouched && 'form-control--invalid'}`}>
               <label htmlFor={props.id}> {props.label} </label>
                {element}

                {!inputState.isValid && inputState.isTouched && <p>{props.errorText}</p>}  {/* yaha yeh hua ki agar inputState.isValid false hai, to errorText prop me jo value hai, wo p tag me show hoga, */}
    </div>
    );

// to render both input and textarea elements 'element' prop was created
};

export default Input;