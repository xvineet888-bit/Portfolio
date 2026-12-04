import type {MetadataRoute} from 'next';
import {projects} from '../lib/data';
export default function sitemap():MetadataRoute.Sitemap{const base=process.env.SITE_URL;if(!base)return [];return ['',...projects.map(p=>'/projects/'+p.slug)].map(path=>({url:base.replace(/\/$/,'')+path}))}
