import { LightningElement } from 'lwc';

export default class Container extends LightningElement {
    home=true;
    course;
    attendance;
    assignments;
    grades;
    detail;
    corid;
    

    handledashboardclick(evt){
        this.home = false;
        this.course = false;
        this.attendance = false;
        this.assignments = false;
        this.grades = false;
        this.detail= false;



        if(evt.detail.component === 'home'){
          this.home=true;
        
        }

        else if(evt.detail.component === 'course'){
            this.course=true;
        }

        else if(evt.detail.component === 'attendance'){
              this.attendance=true;
        }

        else if(evt.detail.component === 'assignments'){
            this.assignments=true;
        }

        else if(evt.detail.component === 'detail'){
          this.detail=true;
          this.corid=evt.detail.id
        
        }


        else{
         this.grades=true;
        }

    

        
   
}
}