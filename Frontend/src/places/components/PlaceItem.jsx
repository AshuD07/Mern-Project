import React, {useState, useContext} from 'react';


import Card from '../../shared/components/UIElements/Card';
import './PlaceItem.css';
import Button from '../../shared/components/FormElements/Button';

import Modal from '../../shared/components/UIElements/Modal';
import { AuthContext } from '../../shared/Context/auth-context';
import { useHttpClient } from '../../shared/Hooks/http-hook';
import ErrorModal from '../../shared/components/UIElements/ErrorModal';
import LoadingSpinner from '../../shared/components/UIElements/LoadingSpinner';

// the Card component is added to display the place item in a card format. 
const PlaceItem = props => {
  const { isLoading, error, sendRequest, clearError } = useHttpClient();
  const auth = useContext(AuthContext);
  const [showMap, setShowMap] = useState(false);

  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const openMapHandler = () => setShowMap(true);

  const closeMapHandler = () => setShowMap(false);

  const showDeleteWarningHandler = () => {
    setShowConfirmModal(true);  //set true to show the modal when user clicks on delete button
  }

  const cancelDeleteHandler = () => {
    setShowConfirmModal(false);  //set false to close the modal when user clicks on cancel button
  }

  const confirmDeleteHandler = async () => {
    setShowConfirmModal(false);   //set false to close the modal after deleting the place
    try {
      await sendRequest(import.meta.env.VITE_BACKEND_URL + `/places/${props.id}`, 'DELETE', null, {
        Authorization: 'Bearer ' + auth.token
      });
      props.onDelete(props.id);
    }catch (err) {
      console.log(err);
    }
    

  }


    return (

      <>
      <ErrorModal error={error} ocClear={clearError} />
        <Modal 
        show={showMap} 
        onCancel={closeMapHandler}
        header={props.address} 
        contentClass="place-item__modal-content" 
        footerClass="place-item__modal-actions" 
        footer={<Button onClick={closeMapHandler}>Close</Button> }
        >
          <div className='map-container'>
            <h2>THE MAP</h2>
          </div>
        </Modal>

        <Modal 
        show={showConfirmModal}  //this is the state that we have created to show the modal when user clicks on delete button. 
        onCancel={cancelDeleteHandler}
        header="Are you sure" 
        footerClass="place__item__modal-actions" 
        footer={
          <>
          <Button inverse onClick={cancelDeleteHandler}> CANCEL </Button>
          <Button danger onClick={confirmDeleteHandler}> DELETE </Button>
          </>
        }>
          <p>Do you want to delete this place? once deleted cannot be undone! </p>
        </Modal>

        <li className="place-item">
  <Card className="place-item__content">
    {isLoading && <LoadingSpinner osOverlay />}
    <div className="place-item__image">
      <img src={`${import.meta.env.VITE_ASSET_URL}/${props.image}`} alt={props.title} />
    </div>

    <div className="place-item__info">
      <h2>{props.title}</h2>
      <h3>{props.address}</h3>
      <p>{props.description}</p>
    </div>
    
    <div className="place-item__actions">
      <Button inverse onClick={openMapHandler}>VIEW ON MAP</Button>

      {auth.userId === props.creatorId && <Button to={`/places/${props.id}`}>EDIT</Button> }
      {auth.userId === props.creatorId && <Button danger onClick={showDeleteWarningHandler}>DELETE</Button> }
    </div>
  </Card>
</li>

</>

    );
};

export default PlaceItem;