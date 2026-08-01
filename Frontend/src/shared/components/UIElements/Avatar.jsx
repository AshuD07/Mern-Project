import React from 'react';

import './Avatar.css';

const Avatar = props => {
  return (
    <div className={`avatar ${props.className}`} style={props.style}>
      <img
        src={props.image}
        alt={props.alt}
        style={{ width: props.width, height: props.width }}
        />
    </div>
  );
};

export default Avatar;

//this component expects the following props from the parent component:
// image: the url of the image to be displayed
// alt: the alt text for the image
// width: the width of the image (optional, default is 50px)
// className: additional class names to be added to the avatar (optional)
// style: additional styles to be added to the avatar (optional)

//this is given by UserItem component in line 10 where we are using the Avatar component to display the image of the user and we are passing the image and alt props to it
// . The image prop is the url of the image and the alt prop is the name of the user. .