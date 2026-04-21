import { LightningElement } from 'lwc';
import  homePage from './riyaLwc6.html';
import  newRegistrationPage from './newRegistrationPage.html';   

export default class RiyaLwc6 extends LightningElement {

   currentView=homePage;


   render()
   {
       return this.currentView;
   }


    changePage()
    {
       this.currentView=newRegistrationPage;
    }

    changePage1()
    {
        this.currentView=homePage;
    }

}