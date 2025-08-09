import { LightningElement } from 'lwc';
import getMarks from '@salesforce/apex/getExamResult.getMarks'

export default class Grades extends LightningElement {
 ExamResultsWeekly;
 

 connectedCallback() {
        this.fetchExamResults();
    }

    fetchExamResults(){
        getMarks({stdid:'a00NS000017mKXlYAM'})
        .then(result =>{
           
             this.ExamResultsWeekly = result
             console.log(this.ExamResultsWeekly)
             

             
        })

        .catch( error => {
            console.error(error);
        });



        


    }


}