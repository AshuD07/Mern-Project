import React from 'react';
import {Link} from 'react-router-dom'
import Card from '../../shared/components/UIElements/Card';
import Avatar from '../../shared/components/UIElements/Avatar';
import './UserItem.css';

//Link is used to navigate to the user page when we click on the user item. We will use the user id to navigate to the user page. 
//it also prevents the default behavior of the anchor tag which is to reload the page.So without Link component the page will reload when we click on the user item and we will lose the state of the application. With Link component we can navigate to the user page without reloading the page and we can keep the state of the application intact.

const UserItem = props => {
    return (
        <li className='user-item'>
            
                
                <Card className='user-item__content'>
                <Link to={`/${props.id}/places`}>

                <div className='user-item__image'>
                    <Avatar image={`${import.meta.env.VITE_ASSET_URL}/${props.image}`} alt={props.name} />  
                </div>

                <div className='user-item__info'>
                    <h2>{props.name}</h2>
                    <h3>
                        {props.placeCount} {props.placeCount === 1 ? 'Place' : 'Places'}
                    </h3>
                </div>
                
                </Link>
                </Card>

            

        </li>
    )
};

export default UserItem;

// in line 10 we are using the avatar component to display the image of the user and we are passing the image and alt props to it.
//  The image prop is the url of the image and the alt prop is the name of the user.
// the Avatar component is a reusable component that can be used to display the image of the user in different parts of the application.