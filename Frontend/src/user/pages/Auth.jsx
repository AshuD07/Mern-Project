import React, { useState, useContext } from "react";
import "./Auth.css";
import Input from "../../shared/components/FormElements/Input";
import Button from "../../shared/components/FormElements/Button";
import Card from "../../shared/components/UIElements/Card";
import ErrorModal from "../../shared/components/UIElements/ErrorModal";
import LoadingSpinner from "../../shared/components/UIElements/LoadingSpinner";

import {
  VALIDATOR_EMAIL,
  VALIDATOR_MINLENGTH,
  VALIDATOR_REQUIRE,
} from "../../shared/util/validators";
import { useForm } from "../../shared/Hooks/form-hook";
import { AuthContext } from "../../shared/Context/auth-context";
import { useHttpClient } from "../../shared/Hooks/http-hook";
import ImageUpload from "../../shared/components/FormElements/ImageUpload";

const Auth = () => {
  const auth = useContext(AuthContext); //this is used to access the authcontext in the Auth component. we can use this to check if the user is logged in or not and also to login and logout the user.
  const [isLoginMode, setIsLoginMode] = useState(true);
  const { isLoading, error, sendRequest, clearError } = useHttpClient();


  const [formState, inputHandler, setFormData] = useForm(
    {
      email: {
        value: "",
        isValid: false,
      },

      password: {
        value: "",
        isValid: false,
      },
    },
    false,
  );

  const switchModeHandler = () => {
    if (!isLoginMode) {
      //this tells that if the user is in signup mode then we need to remove the name input field and set the form data accordingly.
      setFormData(
        {
          // name is undefined because we are removing the name input field from the form and we are not passing any value for it.
          ...formState.inputs,
          name: undefined,
          image:undefined
        },
        formState.inputs.email.isValid && formState.inputs.password.isValid,
      ); //this line is used to set the form validity based on the email and password input fields. If both are valid then the form is valid otherwise it is invalid.
    } else {
      setFormData(
        {
          //here we are adding the name input field to the form and setting its value to an empty string and isValid to false because we are not passing any value for it.
          ...formState.inputs,
          name: {
            value: "",
            isValid: false,
          },
          image: {
            value: null,
            isValid: false
          }
        },
        false,
      );
    }

    setIsLoginMode((prevMode) => !prevMode); //prevMode isn't any type of function react basically thinks like:
    //React sees that you're passing a function to setIsLoginMode.
    //If isLoginMode is true, React effectively does:
    // prevMode = true;
    // !prevMode;  false
  };

  const authSubmitHandler = async (event) => {
    event.preventDefault();

    if (isLoginMode) {
      try{
        const responseData = await sendRequest(import.meta.env.VITE_BACKEND_URL + '/users/login', 'POST',
          JSON.stringify({
          email: formState.inputs.email.value,
          password: formState.inputs.password.value,
          }),
           {
            "Content-Type": "application/json",
          },
        );
        auth.login(responseData.userId, responseData.token);
      } catch (err) {
        console.log(err);
      };

      }else {
      try {
        const imageFile = formState.inputs.image?.value;
        if (!imageFile) {
          throw new Error('Please select an image before signing up.');
        }

        const formData = new FormData();
        formData.append('email', formState.inputs.email.value);
        formData.append('name', formState.inputs.name.value);
        formData.append('password', formState.inputs.password.value);
        formData.append('image', imageFile);
        
         const responseData = await sendRequest(import.meta.env.VITE_BACKEND_URL + '/users/signup', 'POST',
          formData
         );

        auth.login(responseData.userId, responseData.token);
      } catch (err) {
        console.log(err);
      }
    } 
  };

  return (
    <React.Fragment>
      <ErrorModal error={error} onClear={clearError} />

    <Card className="authentication">
      {isLoading && <LoadingSpinner asOverlay />}
      <h2>Login Required</h2>
      <hr />
      <form onSubmit={authSubmitHandler}>
        {!isLoginMode && (
          <Input
            element="input"
            id="name"
            type="text"
            label="Your Name"
            validators={[VALIDATOR_REQUIRE()]}
            errorText="Please Enter a Name."
            onInput={inputHandler}
            errorText="Please provide an Image."
          />
        )}

        {!isLoginMode && <ImageUpload center id="image" onInput={inputHandler} />}

        <Input
          element="input"
          id="email"
          type="email"
          label="E-Mail"
          validators={[VALIDATOR_EMAIL()]}
          errorText="Please Enter a valid email address."
          onInput={inputHandler}
        />

        <Input
          element="input"
          id="password"
          type="password"
          label="password"
          validators={[VALIDATOR_MINLENGTH(6)]}
          errorText="Please Enter a valid email address."
          onInput={inputHandler}
        />

        <Button type="submit" disabled={!formState.isValid}>
          {isLoginMode ? 'LOGIN' : 'SIGN UP'}
        </Button>
      </form>

      <Button inverse onClick={switchModeHandler}>
        Switch To {isLoginMode ? "SIGNUP" : "LOGIN"}
        {/* This is a conditional rendering if isLoginMode is true then it will show SIGNUP otherwise it will show LOGIN. ? is used to check the condition and : is used to separate the two options.
         */}
      </Button>
    </Card>
    </React.Fragment>
  );
};

export default Auth;
