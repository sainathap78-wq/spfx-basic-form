import * as React from 'react';
import type { IHelloWorldProps } from './IHelloWorldProps';
import BasicForm from '../../ReactExplain/BasicForm';



const webpart :  React.FC<IHelloWorldProps> =(props) => {
  return (
    <>
    <p > Spfx web Part </p>
    
    <BasicForm />
    
    </>

  )

}
 export default webpart;