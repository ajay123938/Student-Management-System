import { LightningElement } from 'lwc';
import getStudentData from '@salesforce/apex/Student_data.getStudentData';

export default class CourseWiseGrades extends LightningElement {
enrollment;



 connectedCallback() {
       getStudentData({ stdId: 'a00NS000017mKXlYAM' })
       .then( result =>{
            this.enrollment=result;
            console.log(result)
       });
    }





}