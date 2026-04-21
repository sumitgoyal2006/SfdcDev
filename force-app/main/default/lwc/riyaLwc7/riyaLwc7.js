import { LightningElement,api } from 'lwc';

export default class RiyaLwc7 extends LightningElement {

@api message='Hello';
flag=false;
hasRendered=false;
/*constructor()
{
    super();
   // this.account='Riya';
    console.log('Constructor called from Parent ');
   // console.log('Account is '+this.account);
   
}
connectedCallback()
{
    console.log('Connected Callback called from Parent');
}



disconnectedCallback()
{
    console.log('Disconnected Callback called from Parent');
}

showHideAction()
{
    this.flag=!this.flag;

}*/

renderedCallback()
{    
    console.log('Rendered Callback called from Parent');
    this.message='Updated Message';
    console.log(this.message);
}


}