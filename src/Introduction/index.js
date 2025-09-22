import './style.css'
import { Button } from '../shared-components/Buttons';

function Introduction(){
    return(

        <div className="introduction-container">
        <h1> Intro into React</h1>
        <p> I am learning react</p>
        <Button buttonText={"click Me!"} variant={'primary'} handler={()=>{
            alert("Button clicked")
        }}/>
        </div>
          
    
    )

}

export default Introduction;