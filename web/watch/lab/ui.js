import '../components/controls.js';
import {layout} from '../../shared/layout.js';
import {projects,lessons,createLab} from './session.js';
export const {id,start}=layout({group:'watch',lessons,projects,subject:"Reserve",first:[0,4,8]});
export const session=()=>createLab(id);
