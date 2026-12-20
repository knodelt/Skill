import {tasks} from '../data/mission.js';import {train,trainCost} from './skills.js';
export function startTask(s,k,npc){if(s.task||!tasks[k]||s.energy<trainCost(s,k))return false;s.task={k,npc,index:0};return true}
export function taskStep(s){return s.task?tasks[s.task.k]?.steps[s.task.index]:null}
export function taskTitle(s){return s.task?tasks[s.task.k]?.title:''}
export function completeStep(s,id){let step=taskStep(s);if(!step||step.id!==id)return null;let task=s.task;task.index++;if(task.index<tasks[task.k].steps.length)return {done:false,text:step.text};s.task=null;let levels=train(s,task.k,task.npc);return {done:true,levels,text:step.text}}
