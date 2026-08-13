// NO DIFFERENCE IN V6 SIMILAR AS IT IS...

//this data id,name,image,places is coming from the backend to the frontend.
//  It is first received in Users.jsx, then passed to UserList.jsx using props.We know that props are being pased from Users.jsx to UserList.jsx because in Users.jsx we are using the UserList component and passing the USERS data as props to it.
// From UserList.jsx, it is further passed to UserItem.jsx using props. We know that props are being passed from UserList.jsx to UserItem.jsx because in UserList.jsx we are using the UserItem component and passing the user data as props to it.
// Finally, the data is displayed in the frontend UI. We know that the data is being displayed in the frontend UI because in UserItem.jsx we are using the props to display the user data in the UI.
//  From UserList.jsx, it is further passed to UserItem.jsx using props. \
// Finally, the data is displayed in the frontend UI.

import React, { useEffect, useState } from 'react'
import UserList from '../components/UserList'

import ErrorModal from '../../shared/components/UIElements/ErrorModal';
import LoadingSpinner from '../../shared/components/UIElements/LoadingSpinner';
import { useHttpClient } from '../../shared/Hooks/http-hook';

const Users = () => {
  const { isLoading, error, sendRequest, clearError } = useHttpClient();
  const [loadedUsers, setLoadedUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try{
        const responseData = await sendRequest(import.meta.env.VITE_BACKEND_URL + '/users');
    
        setLoadedUsers(responseData.users);
      } catch (err) {
        console.log(err);
      } 
      }
    fetchUsers();
  }, [sendRequest])

  return (
    <React.Fragment>
      <ErrorModal error={error} onClear={clearError} />
      {isLoading && <div className="center">
        <LoadingSpinner />
      </div>}
      
      {!isLoading && loadedUsers && <UserList items={loadedUsers} />}

    </React.Fragment>
  )
}
/* <UserList items={USERS} /> 
  passes data from Users.jsx to UserList.jsx using props. We know that props are being passed from Users.jsx to UserList.jsx
   because in Users.jsx we are using the UserList component and passing the USERS data as props to it.

   "items" is the name of the prop that we are passing to UserList.jsx.
   "USERS" is the data that we are passing to UserList.jsx. It is an array of objects that contains the user data. Each object in the array represents a user and contains the id, name, image, and places of the user.
   */

export default Users