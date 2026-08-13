// From 52:
import React, { useEffect, useState } from 'react'
import {useParams} from 'react-router-dom'

import PlaceList from '../components/PlaceList';
import { useHttpClient } from '../../shared/Hooks/http-hook';
import ErrorModal from '../../shared/components/UIElements/ErrorModal';
import LoadingSpinner from '../../shared/components/UIElements/LoadingSpinner';

// "C:\Desktop\ReactUD\Frontend\public\images.jpg"  the backward slash is not alloweed in js you can use forward slash or doulble slash '//'

// useParams hook is used to access the dynamic parameters in the route. For example, if we have a route with path="/:userId/places", then we can access the userId parameter in the UserPlaces component using useParams hook. 
// The useParams hook will return an object with the dynamic parameters as key-value pairs.
//  For example, if we have a route with path="/:userId/places" and we navigate to "/u1/places", then the useParams hook will return { userId: 'u1' }.


const UserPlaces = () => {
    const [loadedPlaces, setLoadedPlaces] = useState();
    const { isLoading, error, sendRequest, clearError} = useHttpClient();


    const userId = useParams().userId;  
    // in url if you type /u1/places then userId will be u1 and if you type /u2/places then userId will be u2.
    // and using the params hook we can access the userId in the UserPlaces component and we can use it to filter the places that belong to that user. 
    // For example, if userId is u1, then we can filter the places that have creator as u1 and display only those places in the PlaceList component.

    useEffect(() => {
        const fetchPlaces = async () =>{
            try{
                const responseData =  await sendRequest(`${import.meta.env.VITE_BACKEND_URL}/places/user/${userId}`);
                setLoadedPlaces(responseData.places);
            } catch (err) {
                console.log(err);
            }
        }
        fetchPlaces();
    }, [sendRequest, userId]);

    const placeDeleteHandler = (deletedPlaceId) => {
      setLoadedPlaces(prevPlaces => prevPlaces.filter(place => place.id !==deletedPlaceId))
    };

    // const loadedPlaces = DUMMY_PLACES.filter(place => place.creator === userId);
    // what has been done in the above code is we have filtered the DUMMY_PLACES array and returned only those places that have creator as userId.
    // place => place.creator === userId  this means that we are checking if the creator of the place is equal to the userId that we got from the useParams hook.
    //  If it is true, then we are returning that place in the loadedPlaces array.

  return (
    <React.Fragment>
      <ErrorModal error={error} onClear={clearError}/>
      {isLoading && (
        <div className='center'>
            <LoadingSpinner/>
        </div>)}
      {!isLoading && loadedPlaces && <PlaceList items = {loadedPlaces} onDeletePlace={placeDeleteHandler}/> }
    </React.Fragment>
  )
}

export default UserPlaces;