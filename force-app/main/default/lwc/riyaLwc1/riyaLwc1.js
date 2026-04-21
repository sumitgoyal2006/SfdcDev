import { LightningElement } from 'lwc';
import addAccount from '@salesforce/apex/LightningApex.addAccount';
import {ShowToastEvent} from   'lightning/platformShowToastEvent';
import ToastContainer from 'lightning/toastContainer';
import LightningConfirm from 'lightning/confirm';

export default class RiyaLwc1 extends LightningElement {

    //properties
  
    toastContainer;
   
    connectedCallback()
    {
       
    }



    async handleConfirmDialog()
    {
        const result=LightningConfirm.open({
            message:'Are you sure you want to create this record?',
            label:'Confirm Dialog',
            variant:'default'
        });
        if(result)
        {
            this.handleClick();

        }
        else{
        }    
    }

   

    handleClick()
    {
        let nameField=this.template.querySelector('.nameInput');
        let phoneField=this.template.querySelector('.phoneInput');

        let isValid=true;
       /* if(!nameField.value.trim())
        {
            isValid=false;
            nameField.setCustomValidity('Account Name is Required');
        }
        else{
            nameField.setCustomValidity('');
        }*/

        if(!phoneField.value.trim())
        {
            isValid=false;
            phoneField.setCustomValidity('Phone Number is Required');
        }   
        else{
            phoneField.setCustomValidity('');
        }

       // nameField.reportValidity();
        phoneField.reportValidity();

        if(!isValid)
        {
            return;
        }

    



        addAccount({aName:nameField.value.trim(),aPhone:phoneField.value.trim()})
        .then(result=>{
            //console.log('Record Created Successfully');
            //alert('Account Created Successfully');          
           const evt=new ShowToastEvent({
                title:'Success Message',
                message:'Account Added Successfully',
                variant:'success'
            });
            this.dispatchEvent(evt);
           
        })
        .catch(error=>{
            //console.log('Failed to Create Record'+error);
            //alert('Failed to Create Account');
              const evt=new ShowToastEvent({
                title:'Failure Message',
                message:'Failed to Create Account',
                variant:'error'
            });
            this.dispatchEvent(evt);
        });
        

    }

}