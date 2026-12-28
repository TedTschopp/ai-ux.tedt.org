import '../components/controls.js';
import {layout} from '../../shared/layout.js';
import {projects,lessons,createLab} from './session.js';
export const {id,start}=layout({group:'reef',lessons,projects,subject:"Site",first:[0,4,10]});
export const session=()=>createLab(id);
