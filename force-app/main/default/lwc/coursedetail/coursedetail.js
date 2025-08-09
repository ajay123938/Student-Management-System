import { LightningElement, api } from 'lwc';

export default class coursedetail extends LightningElement {
 @api recordid; // Passed automatically when used as a record page
 
 connectedCallback(){
 console.log("the id is",this.recordid)
 }
}