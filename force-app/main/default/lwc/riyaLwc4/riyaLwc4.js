import { LightningElement,wire } from 'lwc';
import {publish,MessageContext} from 'lightning/messageService';
import salesChannel from '@salesforce/messageChannel/salesChannel__c';

export default class RiyaLwc4 extends LightningElement {
    msgtosend;

    @wire(MessageContext)messageContext;
    

    msgChangeHandler(event)
    {
        this.msgtosend=event.target.value;

    }

    sendHandler()
    {
        //publish message on messageChannel
        try{

             const payLoad={messageText:this.msgtosend};
          publish(this.messageContext,salesChannel,payLoad);
          console.log('Message Published  Successfully');
        }
        catch(error)
        {

                console.log('Error Occured while Publishing Message');
        }
       

    }
}