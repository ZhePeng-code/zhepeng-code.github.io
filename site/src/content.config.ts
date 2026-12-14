import {defineCollection} from 'astro:content'
import {glob} from 'astro/loaders'
import {z} from 'astro/zod'
const required=z.string().trim().min(1)
const schema=z.object({
 title:required,description:required,date:z.coerce.date(),status:z.literal('public'),
 category:required,type:z.enum(['research','reports','cv','datasets']),
 tags:z.array(required).min(1),featured:z.boolean().default(false),
 related:z.array(required).default([]),
 scale:required.optional(),modality:required.optional(),tasks:required.optional(),
 annotations:required.optional(),metrics:required.optional(),source:required.optional(),
 github:z.url().optional(),paper:z.url().optional(),download:z.url().optional()
}).strict()
.refine(d=>d.type!=='datasets'||(d.source && d.tasks && d.scale && d.modality),'数据集需要来源、任务、规模与模态')
export const collections={entries:defineCollection({loader:glob({pattern:'*.md',base:'./content'}),schema})}