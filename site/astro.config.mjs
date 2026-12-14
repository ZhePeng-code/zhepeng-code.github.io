import {unified} from '@astrojs/markdown-remark'
import {defineConfig} from 'astro/config'
import sitemap from '@astrojs/sitemap'
import math from 'remark-math'
import katex from 'rehype-katex'
export default defineConfig({
 site:'https://zhepeng-code.github.io',base:'/',publicDir:'./static',
 integrations:[sitemap()],markdown:{processor:unified({remarkPlugins:[math],rehypePlugins:[katex]})}
})
