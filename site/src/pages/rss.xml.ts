import rss from '@astrojs/rss'
import {entries,href} from '../lib'
export async function GET({site}){
 return rss({site,title:'Peng Zhe',description:'公开研究笔记与汇报',items:(await entries()).filter(e=>e.data.type!=='cv').map(e=>({title:e.data.title,description:e.data.description,link:href(e),pubDate:e.data.date}))})
}