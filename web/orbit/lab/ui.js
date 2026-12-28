import '../components/controls.js';
import {layout} from '../../shared/layout.js';
import {projects,lessons,createLab} from './session.js';
export const {id,start}=layout({group:'orbit',lessons,projects,subject:"Telescope",first:[0,3,6]});
export const session=()=>createLab(id);
