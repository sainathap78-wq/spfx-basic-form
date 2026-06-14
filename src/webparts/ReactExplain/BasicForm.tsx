import * as React from 'react';
import { TextField, Icon, Dropdown , ChoiceGroup ,ComboBox, Slider, DatePicker, PrimaryButton  } from '@fluentui/react';
import styles from './BasicForm.module.scss';

const BasicForm: React.FC = (props) => {
    return (
        <>
        <div className={styles.formContainer}>
            <p className={styles.formTitle}>Hi, This is a Basic Form of Spfx React</p>
            
            

            <form className={styles.inputWrapper}>
            <div className={styles.field}>
            <TextField label="Name"
            placeholder="Enter your name here ....."
            required/>
            <Icon iconName="Contact" className={styles.inputIcon} />
             </div>

                <div className={styles.inputWrapper}>
              <TextField label="Email"
              placeholder="Enter your email here ....."
            required/>
             <Icon iconName="Mail" className={styles.inputIcon} />
            </div>


                <div className={styles.field}>
                    <Icon iconName='Password' />
                    <TextField label='Password'
                        type='password'
                        canRevealPassword
                    />
                </div>


                <TextField label ='File'
                  type="file"/>
 

            {/*Compensation*/}
            <TextField
             label = "Salary"
             prefix="$"
             suffix="USD"
            />


            {/*Dropdown*/} 
            <Dropdown
                label="Text"
            placeholder="Select an option"
            options={[
                {key:'IT', text:'IT'},
                {key:'HR',text:'HR'},
                {key:'Finance',text:'Finance'}
          ]}
            multiSelect />

        {/*Radio Buttons*/}
     <ChoiceGroup label ="Gender"
     options={[
       {key:'Male', text:'Male'},
       {key:'Female',text:'Female'}    
    ]}
/> 
   {/*Searchable Dropdown*/}
  
  <ComboBox label ="Skills"
    placeholder ="Select your skills"
    options={[
        {key:'Spfx Development', text:'Spfx Development'},
        {key:'React Development', text:'React Development'},
        {key:'Power Platform', text:'Power Platform'},
    ]}
    allowFreeform
    autoComplete="on"
  />

  {/*Slider*/}  
  <Slider label ="Experience(Years)"
  min={0}
  max={50}
  step={0.2}
  showValue
  />
<DatePicker
 label="DOJ"
 
/>
<br />
<PrimaryButton 
text="Submit"
iconProps={{ iconName: "Save" }}

onClick={() => alert('Form Submitted!')}

/>

<br />



  {/*Multiline Text Field*/}
   <TextField
    label="Comments"
    multiline
    rows={4}
                
/>
                 </form>
                 </div>
                 </>
)
}
export default BasicForm;                                                           