import {getCollection} from 'astro:content'
import {readFileSync} from 'node:fs'
import {parse} from 'csv-parse/sync'
export const email='mailto:2549775896@qq.com'
export const github='https://github.com/ZhePeng-code'
export const topics=['Medical Ultrasound','Multimodal AI','Vision-Language Models','Medical Image Segmentation','Visual Reasoning','Medical AI Benchmarks']
export const nav={'':'首页',research:'研究笔记',reports:'汇报',about:'关于'}
export const date=d=>d.toISOString().slice(0,10)
export const href=e=>e.data.type==='cv'?'/'+e.id+'/':'/'+e.data.type+'/'+e.id+'/'
export const minutes=e=>Math.max(1,Math.ceil((e.body||'').length/420))
export async function entries(){
 return (await getCollection('entries',e=>e.data.status==='public')).sort((a,b)=>+b.data.date- +a.data.date||a.id.localeCompare(b.id))
}
export const atlas=parse(readFileSync('static/datasets.csv'),{columns:true,bom:true,skip_empty_lines:true})
export function datasets(all){
 return [...all.filter(e=>e.data.type==='datasets').map(({id,data:d})=>({id,name:d.title,full_name:d.description,category:d.category,scale:d.scale,modality_type:d.modality,tasks:d.tasks,annotation_types:d.annotations,metrics:d.metrics,data_repository:d.source,data_url:d.download,paper:d.paper,github:d.github})),...atlas]
}
export const fields={category:'类别',scale:'数据规模',modality_type:'模态',dimension:'维度',tasks:'任务',annotation_types:'标注',metrics:'评价指标',access_level:'访问方式',license:'许可',data_repository:'数据来源',release_year:'发布年份',aliases:'别名',anatomy_primary:'主要部位',anatomy_target:'目标',temporal:'时间特性',representation:'数据形式',split_summary:'划分',paper_title:'论文',paper_venue:'出版物',paper_doi:'论文 DOI',data_doi:'数据 DOI',data_version:'版本',family_type:'类型',family_parent:'母数据集',family_related:'相关数据集',verification_status:'核查状态',verification_date:'核查日期',notes:'备注'}