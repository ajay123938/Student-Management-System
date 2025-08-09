import { LightningElement } from 'lwc';
import getStudentData from '@salesforce/apex/Student_data.getStudentData';
import getcoursebyid from '@salesforce/apex/getcourse.getcoursebyid';
import saveenrollment from '@salesforce/apex/enroll.saveenrollment';


export default class Course extends LightningElement {
    student;
    course;
    id =[];

    connectedCallback() {
        this.fetchStudent();
    }

    fetchStudent() {
        getStudentData({ stdId: 'a00NS000017mKXlYAM' })
            .then(result => {
                this.student = result;

 
                for(let i=0;i<this.student.length;i++){
                    this.id.push(this.student[i].Course__c)
                }
                return getcoursebyid({ studentid: this.id });
            })
            .then(courseResult => {
                this.course = courseResult;
                console.log('Course:', this.course);
            })
            .catch(error => {
                console.error('Error:', error);
            });
    }

    handleclick(eve){
        const corid = eve.target.dataset.component; 
        saveenrollment({stdid:'a00NS000017mKXlYAM',courseid:corid})
    }

    handleclicksub(even){
        const Corid  = even.target.dataset.component; 
        const eve = new CustomEvent('coursedetail',{

            detail:{component:'detail',id:Corid}
        })

        this.dispatchEvent(eve)


    }

   
}
