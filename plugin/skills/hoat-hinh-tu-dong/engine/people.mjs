// Thanh Hải Learn AI · Hoạt hình tự động
// every kind of character: draw(p,design,action,time,mouth)
import {stick,POSES as SP,MOODS} from './stick.mjs'
import {mosquito,BUGPOSES} from './mosquito.mjs'
export const draw=(p,c,a,t,m)=>(c.kind==='mosquito'?mosquito:stick)(p,c,a,t,m)
export const POSES=[...SP,...BUGPOSES]
export {MOODS,BUGPOSES}
