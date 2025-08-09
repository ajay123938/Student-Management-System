import { LightningElement } from 'lwc';

export default class Sidebar extends LightningElement {


handleclick(eve){
     const componentName = eve.target.dataset.component; 
    
     const event = new CustomEvent('dashboardclick', {
      // detail contains only primitives
      detail:{component: componentName}
    });

     this.dispatchEvent(event);

}


}