import { LightningElement,api,wire } from 'lwc';
import { getRecord } from 'lightning/uiRecordApi';

const FIELDS =['Student__c.Name']

export default class Home extends LightningElement {
  @wire(getRecord, { recordId: 'a00NS000017mKXlYAM', fields: FIELDS })
  student;

  handleclick(){
    const even = new CustomEvent('taketosubject',{
      detail:{component:'course'}
    })
this.dispatchEvent(even);
}

}